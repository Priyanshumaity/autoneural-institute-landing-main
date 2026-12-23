import os
import secrets
from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent
PROJECT_ROOT = BASE_DIR.parent

load_dotenv(PROJECT_ROOT / '.env')
load_dotenv(BASE_DIR / '.env')

def _load_or_create_runtime_secret(secret_path: Path) -> str:
    try:
        if secret_path.exists():
            existing = secret_path.read_text(encoding='utf-8').strip()
            if len(existing) >= 32:
                return existing
        generated = secrets.token_urlsafe(48)
        secret_path.write_text(generated, encoding='utf-8')
        try:
            os.chmod(secret_path, 0o600)
        except OSError:
            pass
        return generated
    except OSError:
        return secrets.token_urlsafe(48)


# Persistent runtime fallback keeps tokens & sandbox signatures valid across dev restarts
_RUNTIME_FALLBACK_KEY = _load_or_create_runtime_secret(BASE_DIR / '.runtime_secret_key')
SECRET_KEY = os.environ.get('DJANGO_SECRET_KEY') or _RUNTIME_FALLBACK_KEY

DEBUG = os.environ.get('DJANGO_DEBUG', 'True').lower() in ('1', 'true', 'yes')

ALLOWED_HOSTS = [
    host.strip()
    for host in os.environ.get('DJANGO_ALLOWED_HOSTS', 'localhost,127.0.0.1,.run.app,.googleusercontent.com,*').split(',')
    if host.strip()
]

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'corsheaders',
    'rest_framework',
    'apps.accounts',
    'apps.courses',
    'apps.faculty',
    'apps.admissions',
    'apps.students',
    'apps.lms',
    'apps.assessments',
    'apps.attendance',
    'apps.certificates',
    'apps.notifications',
    'apps.payments',
]

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',
    'corsheaders.middleware.CorsMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'common.middleware.SecurityHeadersMiddleware',
]

ROOT_URLCONF = 'config.urls'
APPEND_SLASH = False

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'config.wsgi.application'
ASGI_APPLICATION = 'config.asgi.application'

# Database configuration: use PostgreSQL DATABASE_URL when reachable, otherwise fall back to local SQLite
DATABASE_URL = os.environ.get('DATABASE_URL', '').strip()
DATABASE_FALLBACK_REASON = None
DATABASES = None

if DATABASE_URL.startswith('postgres://') or DATABASE_URL.startswith('postgresql://'):
    from urllib.parse import parse_qs, unquote, urlparse
    import sys

    parsed = urlparse(DATABASE_URL)
    query_params = parse_qs(parsed.query)
    db_options = {
        key: values[-1]
        for key, values in query_params.items()
        if values and key in {'sslmode', 'sslrootcert', 'sslcert', 'sslkey', 'connect_timeout', 'channel_binding'}
    }
    db_options.setdefault('connect_timeout', 5)
    pg_config = {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': unquote(parsed.path.lstrip('/')),
        'USER': unquote(parsed.username or ''),
        'PASSWORD': unquote(parsed.password or ''),
        'HOST': parsed.hostname or 'localhost',
        'PORT': str(parsed.port or 5432),
        'CONN_MAX_AGE': 60,
        'OPTIONS': db_options,
    }
    allow_fallback = os.environ.get('ALLOW_SQLITE_FALLBACK', 'True').lower() in ('1', 'true', 'yes')
    if allow_fallback:
        try:
            import psycopg2
            test_conn = psycopg2.connect(
                dbname=pg_config['NAME'],
                user=pg_config['USER'],
                password=pg_config['PASSWORD'],
                host=pg_config['HOST'],
                port=pg_config['PORT'],
                connect_timeout=int(db_options.get('connect_timeout', 5)),
                **({k: v for k, v in db_options.items() if k != 'connect_timeout'}),
            )
            test_conn.close()
            DATABASES = {'default': pg_config}
        except Exception as exc:
            DATABASE_FALLBACK_REASON = f"{type(exc).__name__} connecting to {pg_config['HOST']}:{pg_config['PORT']}"
            print(
                f"[AIT] WARNING: PostgreSQL unavailable ({DATABASE_FALLBACK_REASON}); "
                "falling back to local SQLite db.sqlite3. Check DATABASE_URL credentials.",
                file=sys.stderr,
            )
    else:
        DATABASES = {'default': pg_config}

if DATABASES is None:
    DATABASES = {
        'default': {
            'ENGINE': 'django.db.backends.sqlite3',
            'NAME': os.environ.get('DJANGO_SQLITE_PATH', str(BASE_DIR / 'db.sqlite3')),
            'OPTIONS': {
                'timeout': 30,
            },
        }
    }

AUTH_USER_MODEL = 'accounts.User'

AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator', 'OPTIONS': {'min_length': 6}},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]

LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'Asia/Kolkata'
USE_I18N = True
USE_TZ = True

STATIC_URL = '/django-static/'
STATIC_ROOT = BASE_DIR / 'static'
MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

# Security & iframe-aware CORS/CSRF settings (no wildcard CORS with credentials)
CORS_ALLOWED_ORIGINS = [
    origin.strip()
    for origin in os.environ.get(
        'CORS_ALLOWED_ORIGINS',
        'http://localhost:3000,http://127.0.0.1:3000',
    ).split(',')
    if origin.strip()
]
CORS_ALLOW_CREDENTIALS = True

CSRF_TRUSTED_ORIGINS = [
    origin.strip()
    for origin in os.environ.get(
        'CSRF_TRUSTED_ORIGINS',
        'http://localhost:3000,http://127.0.0.1:3000,https://*.run.app,https://*.googleusercontent.com',
    ).split(',')
    if origin.strip()
]

SESSION_COOKIE_HTTPONLY = True
SESSION_COOKIE_SAMESITE = 'None' if not DEBUG else 'Lax'
SESSION_COOKIE_SECURE = not DEBUG
CSRF_COOKIE_SAMESITE = 'None' if not DEBUG else 'Lax'
CSRF_COOKIE_SECURE = not DEBUG
SECURE_PROXY_SSL_HEADER = ('HTTP_X_FORWARDED_PROTO', 'https')

# Caching for rate limiting & throttling
CACHES = {
    'default': {
        'BACKEND': 'django.core.cache.backends.locmem.LocMemCache',
        'LOCATION': 'ait-ratelimit-cache',
    }
}

REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'common.authentication.SignedTokenAuthentication',
        'rest_framework.authentication.SessionAuthentication',
    ],
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.AllowAny',
    ],
    'DEFAULT_RENDERER_CLASSES': [
        'rest_framework.renderers.JSONRenderer',
    ],
    'EXCEPTION_HANDLER': 'common.exceptions.custom_exception_handler',
    'DEFAULT_THROTTLE_RATES': {
        'login': '10/minute',
        'public_write': '30/minute',
        'public_read': '120/minute',
        'payment_order': '12/minute',
        'payment_action': '25/minute',
        'webhook': '60/minute',
        'cert_verify': '30/minute',
        'portal_action': '40/minute',
        'admin_action': '90/minute',
    },
}

# Backend-only secrets (never exposed to Next.js client)
RAZORPAY_KEY_ID = os.environ.get('RAZORPAY_KEY_ID', '').strip()
RAZORPAY_KEY_SECRET = os.environ.get('RAZORPAY_KEY_SECRET', '').strip()
RAZORPAY_WEBHOOK_SECRET = os.environ.get('RAZORPAY_WEBHOOK_SECRET', '').strip()
RAZORPAY_SANDBOX_FALLBACK_SECRET = os.environ.get('RAZORPAY_SANDBOX_FALLBACK_SECRET') or _RUNTIME_FALLBACK_KEY

ADMIN_PASSCODE = os.environ.get('ADMIN_PASSCODE', '').strip()
ADMIN_EMAIL = os.environ.get('ADMIN_EMAIL', 'admin@autoneural.in').strip().lower()
ADMIN_MFA_REQUIRED = os.environ.get('ADMIN_MFA_REQUIRED', 'False').lower() in ('1', 'true', 'yes')

SMTP_HOST = os.environ.get('SMTP_HOST', '').strip()
SMTP_PORT = int(os.environ.get('SMTP_PORT', '587'))
SMTP_USER = os.environ.get('SMTP_USER', '').strip()
SMTP_PASS = os.environ.get('SMTP_PASS', '').strip()
SMTP_FROM = os.environ.get('SMTP_FROM', 'AutoNeural Institute of Technology <admissions@autoneural.in>').strip()

MAX_UPLOAD_BYTES = 10 * 1024 * 1024
ALLOWED_MATERIAL_EXTENSIONS = {'.pdf', '.zip', '.json', '.csv', '.txt', '.md', '.png', '.jpg', '.jpeg'}
