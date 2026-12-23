import hashlib
import hmac
import json
import pyotp
from django.core.cache import cache
from django.core.files.uploadedfile import SimpleUploadedFile
from django.core.management import call_command
from django.test import TestCase
from rest_framework.test import APIClient

from apps.accounts.models import User
from apps.admissions.models import AdmissionRegistration
from apps.lms.models import CourseEnrollment
from apps.notifications.models import EmailDispatchLog
from apps.payments.models import PaymentTransaction
from apps.payments.services import get_razorpay_webhook_secret, sign_razorpay_order_payment
from common.authentication import issue_signed_token


class AitDjangoBackendSecurityTests(TestCase):
    def setUp(self):
        cache.clear()
        call_command('seed_ait')
        self.client = APIClient()

    def test_public_bootstrap_returns_seed_data(self):
        res = self.client.get('/api/public/bootstrap')
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertEqual(data['webinarConfig']['offerPriceInr'], 9)
        self.assertEqual(len(data['trainers']), 4)
        self.assertEqual(len(data['bonuses']), 3)
        self.assertGreaterEqual(len(data['courses']), 1)

    def test_admin_bootstrap_mfa_and_rbac_config_update(self):
        st = self.client.get('/api/admin/auth-status').json()
        self.assertTrue(st['needsBootstrap'])

        # Unauthenticated admin overview must return 401/403
        unauth = self.client.get('/api/admin/overview')
        self.assertIn(unauth.status_code, (401, 403))

        boot = self.client.post('/api/admin/bootstrap', {'passcode': 'MasterAdmin#2026'}, format='json')
        self.assertEqual(boot.status_code, 200)
        token = boot.json()['adminToken']

        # Second bootstrap attempt blocked
        boot2 = self.client.post('/api/admin/bootstrap', {'passcode': 'AnotherPass#2026'}, format='json')
        self.assertEqual(boot2.status_code, 400)

        # Enable Admin MFA
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {token}')
        mfa_setup = self.client.post('/api/admin/mfa/setup')
        self.assertEqual(mfa_setup.status_code, 200)
        secret = mfa_setup.json()['secret']
        totp = pyotp.TOTP(secret)

        mfa_enable = self.client.post('/api/admin/mfa/toggle', {'action': 'enable', 'otp': totp.now()}, format='json')
        self.assertEqual(mfa_enable.status_code, 200)
        self.assertTrue(mfa_enable.json()['mfaEnabled'])

        # Login without OTP fails when MFA is enabled
        self.client.credentials()
        login_no_otp = self.client.post('/api/admin/login', {'passcode': 'MasterAdmin#2026'}, format='json')
        self.assertEqual(login_no_otp.status_code, 401)
        self.assertTrue(login_no_otp.json().get('mfaRequired'))

        # Login with valid OTP succeeds
        login_ok = self.client.post(
            '/api/admin/login',
            {'passcode': 'MasterAdmin#2026', 'otp': totp.now()},
            format='json',
        )
        self.assertEqual(login_ok.status_code, 200)
        fresh_token = login_ok.json()['adminToken']

        # Reject unsafe javascript URL
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {fresh_token}')
        bad_url = self.client.put('/api/admin/config', {'liveJoinUrl': 'javascript:alert(1)'}, format='json')
        self.assertEqual(bad_url.status_code, 400)

        # Valid price & date update persists
        upd = self.client.put('/api/admin/config', {'offerPriceInr': 49, 'saturdayDate': 'Sat, 26 Dec 2026'}, format='json')
        self.assertEqual(upd.status_code, 200)
        self.assertEqual(upd.json()['webinarConfig']['offerPriceInr'], 49)

    def test_razorpay_order_ignores_tampered_price_and_verifies_hmac(self):
        # Attempt to tamper price in request payload -> server must still charge 9 INR
        create = self.client.post(
            '/api/payments/create-order',
            {
                'fullName': 'Aarav Sharma',
                'email': 'aarav@example.com',
                'mobile': '9876543210',
                'portalPassword': 'StudentPassword123',
                'ageGroup': '21-25',
                'currentStatus': 'IT / Software',
                'selectedSessionDay': 'Sunday',
                'consentAccepted': True,
                'amountInr': 0,
            },
            format='json',
        )
        self.assertEqual(create.status_code, 200)
        order_data = create.json()
        self.assertEqual(order_data['amountInr'], 9)
        self.assertEqual(order_data['amountPaise'], 900)

        # Forged signature must fail and NOT confirm enrollment
        bad_verify = self.client.post(
            '/api/payments/verify',
            {
                'registrationId': order_data['registrationId'],
                'razorpayOrderId': order_data['orderId'],
                'razorpayPaymentId': 'pay_forged_123',
                'razorpaySignature': '0000forgedsignature0000',
            },
            format='json',
        )
        self.assertEqual(bad_verify.status_code, 400)
        enrollment = CourseEnrollment.objects.get(registration_id=order_data['registrationId'])
        self.assertEqual(enrollment.status, CourseEnrollment.STATUS_PENDING)

        # Valid authorization + signature verification confirms registration and activates LMS
        auth_res = self.client.post(
            '/api/payments/test-authorize',
            {'registrationId': order_data['registrationId'], 'orderId': order_data['orderId']},
            format='json',
        )
        self.assertEqual(auth_res.status_code, 200)
        verify_res = self.client.post(
            '/api/payments/verify',
            {
                'registrationId': order_data['registrationId'],
                'razorpayOrderId': auth_res.json()['razorpayOrderId'],
                'razorpayPaymentId': auth_res.json()['razorpayPaymentId'],
                'razorpaySignature': auth_res.json()['razorpaySignature'],
            },
            format='json',
        )
        self.assertEqual(verify_res.status_code, 200)
        self.assertTrue(verify_res.json()['verified'])
        enrollment.refresh_from_db()
        self.assertEqual(enrollment.status, CourseEnrollment.STATUS_ACTIVE)

    def test_razorpay_webhook_raw_signature_idempotency_and_refund(self):
        create = self.client.post(
            '/api/payments/create-order',
            {
                'fullName': 'Priya Nair',
                'email': 'priya@example.com',
                'mobile': '9123456789',
                'portalPassword': 'PriyaPassword123',
                'ageGroup': '26-30',
                'currentStatus': 'Freelancer',
                'selectedSessionDay': 'Saturday',
                'consentAccepted': True,
            },
            format='json',
        ).json()

        payload = {
            'event': 'payment.captured',
            'created_at': 1766000001,
            'payload': {
                'payment': {
                    'entity': {
                        'id': 'pay_webhook_999',
                        'order_id': create['orderId'],
                        'amount': 900,
                        'currency': 'INR',
                    }
                }
            },
        }
        raw_bytes = json.dumps(payload).encode('utf-8')
        secret = get_razorpay_webhook_secret()
        valid_sig = hmac.new(secret.encode('utf-8'), raw_bytes, hashlib.sha256).hexdigest()

        # Forged webhook rejected
        forged_res = self.client.post(
            '/api/payments/webhook',
            data=raw_bytes,
            content_type='application/json',
            HTTP_X_RAZORPAY_SIGNATURE='invalid_sig',
            HTTP_X_RAZORPAY_EVENT_ID='evt_001',
        )
        self.assertEqual(forged_res.status_code, 400)

        # Valid webhook confirms payment
        ok_res = self.client.post(
            '/api/payments/webhook',
            data=raw_bytes,
            content_type='application/json',
            HTTP_X_RAZORPAY_SIGNATURE=valid_sig,
            HTTP_X_RAZORPAY_EVENT_ID='evt_001',
        )
        self.assertEqual(ok_res.status_code, 200)
        reg = AdmissionRegistration.objects.get(id=create['registrationId'])
        self.assertEqual(reg.payment_status, 'confirmed')

        # Duplicate webhook event is idempotent
        dup_res = self.client.post(
            '/api/payments/webhook',
            data=raw_bytes,
            content_type='application/json',
            HTTP_X_RAZORPAY_SIGNATURE=valid_sig,
            HTTP_X_RAZORPAY_EVENT_ID='evt_001',
        )
        self.assertEqual(dup_res.status_code, 200)
        self.assertTrue(dup_res.json().get('idempotent'))

        # Refund webhook revokes enrollment
        refund_payload = {
            'event': 'refund.processed',
            'created_at': 1766000099,
            'payload': {
                'refund': {
                    'entity': {
                        'id': 'rfnd_webhook_888',
                        'payment_id': 'pay_webhook_999',
                        'amount': 900,
                    }
                }
            },
        }
        r_bytes = json.dumps(refund_payload).encode('utf-8')
        r_sig = hmac.new(secret.encode('utf-8'), r_bytes, hashlib.sha256).hexdigest()
        refund_res = self.client.post(
            '/api/payments/webhook',
            data=r_bytes,
            content_type='application/json',
            HTTP_X_RAZORPAY_SIGNATURE=r_sig,
            HTTP_X_RAZORPAY_EVENT_ID='evt_002',
        )
        self.assertEqual(refund_res.status_code, 200)
        reg.refresh_from_db()
        self.assertEqual(reg.payment_status, 'refunded')
        self.assertEqual(reg.enrollment.status, CourseEnrollment.STATUS_REVOKED)

    def test_student_isolation_faculty_grading_and_secure_file_upload(self):
        # Bootstrap admin & create faculty account
        admin_token = self.client.post('/api/admin/bootstrap', {'passcode': 'AdminSecret99'}, format='json').json()['adminToken']
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {admin_token}')
        fac_res = self.client.post(
            '/api/admin/faculty',
            {'email': 'mentor@autoneural.in', 'fullName': 'Amit Das', 'password': 'MentorPassword1'},
            format='json',
        )
        self.assertEqual(fac_res.status_code, 201)

        # Reject dangerous file extension (.exe)
        bad_file = SimpleUploadedFile('malware.exe', b'MZ...', content_type='application/octet-stream')
        bad_upload = self.client.post('/api/lms/materials', {'title': 'Bad', 'file': bad_file}, format='multipart')
        self.assertEqual(bad_upload.status_code, 400)

        # Accept safe .pdf learning material
        pdf_file = SimpleUploadedFile('ai-playbook.pdf', b'%PDF-1.4\n%Safe', content_type='application/pdf')
        good_upload = self.client.post('/api/lms/materials', {'title': 'AI Playbook', 'file': pdf_file}, format='multipart')
        self.assertEqual(good_upload.status_code, 201)
        material_id = good_upload.json()['material']['id']

        # Register & confirm student
        self.client.credentials()
        ord_res = self.client.post(
            '/api/payments/create-order',
            {
                'fullName': 'Rohan Verma',
                'email': 'rohan@example.com',
                'mobile': '9888877777',
                'portalPassword': 'RohanPassword9',
                'ageGroup': '21-25',
                'currentStatus': 'Student',
                'selectedSessionDay': 'Sunday',
                'consentAccepted': True,
            },
            format='json',
        ).json()
        sig = sign_razorpay_order_payment(ord_res['orderId'], 'pay_rohan_1')
        verify = self.client.post(
            '/api/payments/verify',
            {
                'registrationId': ord_res['registrationId'],
                'razorpayOrderId': ord_res['orderId'],
                'razorpayPaymentId': 'pay_rohan_1',
                'razorpaySignature': sig,
            },
            format='json',
        ).json()
        student_token = verify['portalToken']

        # Student cannot access admin or faculty endpoints
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {student_token}')
        self.assertEqual(self.client.get('/api/admin/overview').status_code, 403)
        self.assertEqual(self.client.get('/api/faculty/overview').status_code, 403)

        # Student can access own LMS, download material, and submit assignment
        me_res = self.client.get('/api/portal/me')
        self.assertEqual(me_res.status_code, 200)
        cert_code = me_res.json()['lms']['certificate']['credentialCode']

        dl_res = self.client.get(f'/api/lms/materials/{material_id}/download')
        self.assertEqual(dl_res.status_code, 200)

        sub_res = self.client.post(
            '/api/assessments/submit',
            {'notes': 'Built an n8n lead router connecting Webhook + Gemini + Sheets.'},
            format='json',
        )
        self.assertEqual(sub_res.status_code, 201)
        sub_id = sub_res.json()['submission']['id']

        # Faculty logs in, grades submission, marks attendance
        self.client.credentials()
        fac_login = self.client.post(
            '/api/auth/login',
            {'email': 'mentor@autoneural.in', 'password': 'MentorPassword1'},
            format='json',
        )
        self.assertEqual(fac_login.status_code, 200)
        fac_token = fac_login.json()['token']

        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {fac_token}')
        grade_res = self.client.post(
            '/api/faculty/grade',
            {'submissionId': sub_id, 'score': 94, 'facultyFeedback': 'Clean n8n error handling.'},
            format='json',
        )
        self.assertEqual(grade_res.status_code, 200)
        self.assertEqual(grade_res.json()['submission']['score'], 94)

        att_res = self.client.post(
            '/api/faculty/attendance',
            {'registrationId': ord_res['registrationId'], 'status': 'present', 'completionPercent': 100},
            format='json',
        )
        self.assertEqual(att_res.status_code, 200)

        # Public certificate verification returns valid credential
        self.client.credentials()
        cert_check = self.client.get(f'/api/certificates/verify/{cert_code}')
        self.assertEqual(cert_check.status_code, 200)
        self.assertTrue(cert_check.json()['valid'])

    def test_health_check_public_and_admin_detail(self):
        pub = self.client.get('/api/health')
        self.assertEqual(pub.status_code, 200)
        pub_data = pub.json()
        self.assertEqual(pub_data['status'], 'ok')
        self.assertEqual(pub_data['database']['status'], 'healthy')
        self.assertEqual(pub_data['database']['integrity'], 'ok')
        self.assertEqual(pub_data['database']['fkIssues'], 0)
        self.assertEqual(pub_data['database']['missingTables'], [])
        self.assertNotIn('tableCounts', pub_data['database'])
        self.assertNotIn('fallbackActive', pub_data['database'])

        # Anonymous ?detail=1 must NOT expose internal table counts
        pub_detail = self.client.get('/api/health?detail=1')
        self.assertEqual(pub_detail.status_code, 200)
        self.assertNotIn('tableCounts', pub_detail.json()['database'])

        # Authenticated admin ?detail=1 receives tableCounts
        admin_token = self.client.post(
            '/api/admin/bootstrap', {'passcode': 'HealthAdmin99'}, format='json'
        ).json()['adminToken']
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {admin_token}')
        adm = self.client.get('/api/health?detail=1')
        self.assertEqual(adm.status_code, 200)
        self.assertIn('tableCounts', adm.json()['database'])
        self.assertGreaterEqual(adm.json()['database']['tablesChecked'], 15)

    def test_payment_idempotency_and_rate_limiting(self):
        payload = {
            'fullName': 'Burst Tester',
            'email': 'burst@example.com',
            'mobile': '9777766666',
            'portalPassword': 'BurstPassword9',
            'ageGroup': '21-25',
            'currentStatus': 'IT / Software',
            'selectedSessionDay': 'Saturday',
            'consentAccepted': True,
        }
        # First two identical rapid requests reuse the exact same pending order
        first = self.client.post('/api/payments/create-order', payload, format='json')
        self.assertEqual(first.status_code, 200)
        second = self.client.post('/api/payments/create-order', payload, format='json')
        self.assertEqual(second.status_code, 200)
        self.assertEqual(first.json()['orderId'], second.json()['orderId'])
        self.assertEqual(first.json()['registrationId'], second.json()['registrationId'])

        # Exceeding per-IP+email burst limit (5/60s) returns 429 with Retry-After
        saw_429 = False
        for _ in range(6):
            res = self.client.post('/api/payments/create-order', payload, format='json')
            if res.status_code == 429:
                saw_429 = True
                self.assertIn('Retry-After', res.headers)
                self.assertTrue(res.json().get('error'))
                break
        self.assertTrue(saw_429)

    def test_security_headers_and_login_rate_limit(self):
        res = self.client.get('/api/public/bootstrap')
        self.assertEqual(res.headers.get('X-Content-Type-Options'), 'nosniff')
        self.assertIsNone(res.headers.get('X-Frame-Options'))

        admin_res = self.client.get('/api/admin/overview')
        self.assertIn('no-store', admin_res.headers.get('Cache-Control', ''))

        saw_429 = False
        for _ in range(12):
            login_res = self.client.post('/api/admin/login', {'passcode': 'WrongPass1'}, format='json')
            if login_res.status_code == 429:
                saw_429 = True
                self.assertIn('Retry-After', login_res.headers)
                break
        self.assertTrue(saw_429)

    def test_unpaid_create_order_cannot_overwrite_existing_student_password(self):
        first = self.client.post(
            '/api/payments/create-order',
            {
                'fullName': 'Original Student',
                'email': 'victim@example.com',
                'mobile': '9811122233',
                'portalPassword': 'OriginalPassword1',
                'ageGroup': '21-25',
                'currentStatus': 'Student',
                'selectedSessionDay': 'Sunday',
                'consentAccepted': True,
            },
            format='json',
        )
        self.assertEqual(first.status_code, 200)

        # Different session day bypasses 20s pending-order reuse and hits User.get_or_create
        spoof = self.client.post(
            '/api/payments/create-order',
            {
                'fullName': 'Attacker Name',
                'email': 'victim@example.com',
                'mobile': '9999988888',
                'portalPassword': 'AttackerPassword9',
                'ageGroup': '26-30',
                'currentStatus': 'Freelancer',
                'selectedSessionDay': 'Saturday',
                'consentAccepted': True,
            },
            format='json',
        )
        self.assertEqual(spoof.status_code, 200)

        user = User.objects.get(email='victim@example.com')
        self.assertTrue(user.check_password('OriginalPassword1'))
        self.assertFalse(user.check_password('AttackerPassword9'))
        self.assertEqual(user.full_name, 'Original Student')

    def test_refunded_registration_is_immutable_and_emails_not_duplicated(self):
        create = self.client.post(
            '/api/payments/create-order',
            {
                'fullName': 'Refund Guard',
                'email': 'refundguard@example.com',
                'mobile': '9822233344',
                'portalPassword': 'GuardPassword1',
                'ageGroup': '21-25',
                'currentStatus': 'Student',
                'selectedSessionDay': 'Sunday',
                'consentAccepted': True,
            },
            format='json',
        ).json()
        sig = sign_razorpay_order_payment(create['orderId'], 'pay_guard_1')

        # Confirm twice -> should send confirmation email only ONCE
        v1 = self.client.post(
            '/api/payments/verify',
            {
                'registrationId': create['registrationId'],
                'razorpayOrderId': create['orderId'],
                'razorpayPaymentId': 'pay_guard_1',
                'razorpaySignature': sig,
            },
            format='json',
        )
        self.assertEqual(v1.status_code, 200)
        v2 = self.client.post(
            '/api/payments/verify',
            {
                'registrationId': create['registrationId'],
                'razorpayOrderId': create['orderId'],
                'razorpayPaymentId': 'pay_guard_1',
                'razorpaySignature': sig,
            },
            format='json',
        )
        self.assertEqual(v2.status_code, 200)
        self.assertEqual(
            EmailDispatchLog.objects.filter(registration_id=create['registrationId'], trigger='payment_confirmed').count(),
            1,
        )

        # Refund via admin
        admin_token = self.client.post(
            '/api/admin/bootstrap', {'passcode': 'RefundAdmin99'}, format='json'
        ).json()['adminToken']
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {admin_token}')
        ref = self.client.post(
            '/api/admin/payments/refund',
            {'registrationId': create['registrationId'], 'reason': 'Audit test'},
            format='json',
        )
        self.assertEqual(ref.status_code, 200)
        self.client.credentials()

        # Refunded registration cannot be re-confirmed, retried, or downgraded to failed
        reconfirm = self.client.post(
            '/api/payments/verify',
            {
                'registrationId': create['registrationId'],
                'razorpayOrderId': create['orderId'],
                'razorpayPaymentId': 'pay_guard_1',
                'razorpaySignature': sig,
            },
            format='json',
        )
        self.assertEqual(reconfirm.status_code, 400)
        self.assertFalse(reconfirm.json().get('verified'))

        retry = self.client.post(
            '/api/payments/retry-order',
            {'registrationId': create['registrationId']},
            format='json',
        )
        self.assertEqual(retry.status_code, 400)

        mark_fail = self.client.post(
            '/api/payments/mark-failed',
            {'registrationId': create['registrationId'], 'reason': 'Should ignore'},
            format='json',
        )
        self.assertEqual(mark_fail.status_code, 200)

        reg = AdmissionRegistration.objects.get(id=create['registrationId'])
        self.assertEqual(reg.payment_status, AdmissionRegistration.STATUS_REFUNDED)

        # Duplicate refund webhooks with same refund_id create only 1 refund transaction
        secret = get_razorpay_webhook_secret()
        for evt_id, evt_name in (('evt_rf_1', 'refund.created'), ('evt_rf_2', 'refund.processed')):
            payload = {
                'event': evt_name,
                'created_at': 1766001000,
                'payload': {
                    'refund': {
                        'entity': {
                            'id': 'rfnd_dedup_777',
                            'payment_id': 'pay_guard_1',
                            'amount': 900,
                        }
                    }
                },
            }
            raw = json.dumps(payload).encode('utf-8')
            w_sig = hmac.new(secret.encode('utf-8'), raw, hashlib.sha256).hexdigest()
            w_res = self.client.post(
                '/api/payments/webhook',
                data=raw,
                content_type='application/json',
                HTTP_X_RAZORPAY_SIGNATURE=w_sig,
                HTTP_X_RAZORPAY_EVENT_ID=evt_id,
            )
            self.assertEqual(w_res.status_code, 200)

        self.assertEqual(
            PaymentTransaction.objects.filter(
                registration=reg,
                razorpay_refund_id='rfnd_dedup_777',
                status=PaymentTransaction.STATUS_REFUNDED,
            ).count(),
            1,
        )

        # payment.captured webhook for refunded registration returns 200 ignored_refunded
        cap_payload = {
            'event': 'payment.captured',
            'created_at': 1766001001,
            'payload': {
                'payment': {
                    'entity': {
                        'id': 'pay_guard_1',
                        'order_id': create['orderId'],
                        'amount': 900,
                        'currency': 'INR',
                    }
                }
            },
        }
        cap_raw = json.dumps(cap_payload).encode('utf-8')
        cap_sig = hmac.new(secret.encode('utf-8'), cap_raw, hashlib.sha256).hexdigest()
        cap_res = self.client.post(
            '/api/payments/webhook',
            data=cap_raw,
            content_type='application/json',
            HTTP_X_RAZORPAY_SIGNATURE=cap_sig,
            HTTP_X_RAZORPAY_EVENT_ID='evt_cap_after_refund',
        )
        self.assertEqual(cap_res.status_code, 200)
        self.assertEqual(cap_res.json().get('status'), 'ignored_refunded')
        reg.refresh_from_db()
        self.assertEqual(reg.payment_status, AdmissionRegistration.STATUS_REFUNDED)

    def test_role_demotion_invalid_numbers_and_empty_upload_rejected(self):
        # Create faculty user, issue FACULTY token, then demote to STUDENT -> token must be rejected
        fac_user = User.objects.create_user(
            email='demoted@autoneural.in',
            password='FacPassword1',
            full_name='Demoted Mentor',
            role=User.ROLE_FACULTY,
        )
        stale_token = issue_signed_token(role='FACULTY', user_id=fac_user.id, email=fac_user.email)
        fac_user.role = User.ROLE_STUDENT
        fac_user.save(update_fields=['role'])

        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {stale_token}')
        demoted_res = self.client.get('/api/faculty/overview')
        self.assertIn(demoted_res.status_code, (401, 403))

        # Admin validation checks for non-numeric inputs and empty file upload
        self.client.credentials()
        admin_token = self.client.post(
            '/api/admin/bootstrap', {'passcode': 'ValidatorAdmin99'}, format='json'
        ).json()['adminToken']
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {admin_token}')

        bad_course = self.client.post(
            '/api/admin/courses',
            {'title': 'Bad Price Course', 'slug': 'bad-price-course', 'priceInr': 'abc'},
            format='json',
        )
        self.assertEqual(bad_course.status_code, 400)

        bad_grade = self.client.post(
            '/api/faculty/grade',
            {'submissionId': 'not-a-number', 'score': 90},
            format='json',
        )
        self.assertEqual(bad_grade.status_code, 400)

        empty_pdf = SimpleUploadedFile('empty.pdf', b'', content_type='application/pdf')
        empty_upload = self.client.post('/api/lms/materials', {'title': 'Empty', 'file': empty_pdf}, format='multipart')
        self.assertEqual(empty_upload.status_code, 400)

        # Register student and test non-numeric completionPercent returns 400
        self.client.credentials()
        order = self.client.post(
            '/api/payments/create-order',
            {
                'fullName': 'Number Check',
                'email': 'numcheck@example.com',
                'mobile': '9833344455',
                'portalPassword': 'NumPassword1',
                'ageGroup': '21-25',
                'currentStatus': 'Student',
                'selectedSessionDay': 'Sunday',
                'consentAccepted': True,
            },
            format='json',
        ).json()
        sig = sign_razorpay_order_payment(order['orderId'], 'pay_num_1')
        s_token = self.client.post(
            '/api/payments/verify',
            {
                'registrationId': order['registrationId'],
                'razorpayOrderId': order['orderId'],
                'razorpayPaymentId': 'pay_num_1',
                'razorpaySignature': sig,
            },
            format='json',
        ).json()['portalToken']

        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {s_token}')
        bad_assign = self.client.post(
            '/api/assessments/submit',
            {'assignmentId': 'invalid-id', 'notes': 'Testing numeric validation check.'},
            format='json',
        )
        self.assertEqual(bad_assign.status_code, 400)

        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {admin_token}')
        bad_att = self.client.post(
            '/api/faculty/attendance',
            {'registrationId': order['registrationId'], 'status': 'present', 'completionPercent': 'xyz'},
            format='json',
        )
        self.assertEqual(bad_att.status_code, 400)

        # Invalid webhook amount returns 400 cleanly instead of 500
        self.client.credentials()
        secret = get_razorpay_webhook_secret()
        bad_wh_payload = {
            'event': 'payment.captured',
            'created_at': 1766002000,
            'payload': {
                'payment': {
                    'entity': {
                        'id': 'pay_bad_amt',
                        'order_id': order['orderId'],
                        'amount': 'not-an-int',
                        'currency': 'INR',
                    }
                }
            },
        }
        bad_raw = json.dumps(bad_wh_payload).encode('utf-8')
        bad_sig = hmac.new(secret.encode('utf-8'), bad_raw, hashlib.sha256).hexdigest()
        bad_wh = self.client.post(
            '/api/payments/webhook',
            data=bad_raw,
            content_type='application/json',
            HTTP_X_RAZORPAY_SIGNATURE=bad_sig,
            HTTP_X_RAZORPAY_EVENT_ID='evt_bad_amount',
        )
        self.assertEqual(bad_wh.status_code, 400)



