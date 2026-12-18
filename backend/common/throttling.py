import hashlib
from django.core.cache import cache


def _rate_key(scope: str, identifier: str) -> str:
    digest = hashlib.sha256(f'{scope}:{identifier}'.encode('utf-8')).hexdigest()[:32]
    return f'rl:{scope}:{digest}'


def check_and_increment_rate_limit(scope: str, identifier: str, limit: int = 8, window_seconds: int = 300) -> tuple[bool, int]:
    """
    Returns (allowed, remaining_attempts). Increments failure counter only on failed logins
    or calls directly on login attempts to block brute force.
    """
    key = _rate_key(scope, identifier)
    count = cache.get(key, 0)
    if count >= limit:
        return (False, 0)
    new_count = count + 1
    cache.set(key, new_count, timeout=window_seconds)
    return (True, max(0, limit - new_count))


def reset_rate_limit(scope: str, identifier: str) -> None:
    cache.delete(_rate_key(scope, identifier))


def get_client_ip(request) -> str:
    xff = request.META.get('HTTP_X_FORWARDED_FOR', '')
    if xff:
        return xff.split(',')[0].strip()
    return request.META.get('REMOTE_ADDR', 'unknown')
