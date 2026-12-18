from apps.accounts.models import AuditLog
from common.throttling import get_client_ip


def log_audit_event(
    *,
    action: str,
    actor_email: str = '',
    actor_role: str = 'SYSTEM',
    target_type: str = '',
    target_id: str = '',
    details: dict | None = None,
    request=None,
):
    ip = get_client_ip(request) if request is not None else 'internal'
    AuditLog.objects.create(
        action=action[:100],
        actor_email=actor_email[:254],
        actor_role=actor_role[:20],
        target_type=target_type[:60],
        target_id=str(target_id)[:64],
        details=details or {},
        ip_address=ip[:64],
    )
