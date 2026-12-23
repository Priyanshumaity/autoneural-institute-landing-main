import hashlib
import math
import threading
import time
from django.core.cache import cache
from rest_framework import status
from rest_framework.response import Response
from rest_framework.throttling import SimpleRateThrottle

_LOCK = threading.Lock()
_MEMORY_WINDOWS: dict[str, list[float]] = {}
_LAST_SWEEP = 0.0


def _rate_key(scope: str, identifier: str) -> str:
    digest = hashlib.sha256(f'{scope}:{identifier}'.encode('utf-8')).hexdigest()[:32]
    return f'rl:{scope}:{digest}'


def get_client_ip(request) -> str:
    xff = request.META.get('HTTP_X_FORWARDED_FOR', '')
    if xff:
        return xff.split(',')[0].strip()[:64]
    return (request.META.get('REMOTE_ADDR', 'unknown') or 'unknown')[:64]


def _sweep_expired(now: float) -> None:
    global _LAST_SWEEP
    if now - _LAST_SWEEP < 60:
        return
    _LAST_SWEEP = now
    cutoff = now - 600
    stale_keys = [k for k, ts_list in _MEMORY_WINDOWS.items() if not ts_list or ts_list[-1] < cutoff]
    for k in stale_keys:
        _MEMORY_WINDOWS.pop(k, None)


def check_and_increment_rate_limit(
    scope: str,
    identifier: str,
    limit: int = 8,
    window_seconds: int = 300,
) -> tuple[bool, int]:
    """
    Thread-safe sliding-window rate limiter.
    Returns (allowed, remaining_attempts).
    """
    allowed, remaining, _ = check_rate_limit_with_retry(
        scope,
        identifier,
        limit=limit,
        window_seconds=window_seconds,
    )
    return (allowed, remaining)


def check_rate_limit_with_retry(
    scope: str,
    identifier: str,
    limit: int = 8,
    window_seconds: int = 300,
) -> tuple[bool, int, int]:
    """
    Thread-safe atomic sliding-window rate limiter returning
    (allowed, remaining_attempts, retry_after_seconds).
    Uses process lock + Django cache clear integration so tests calling cache.clear() reset cleanly.
    """
    key = _rate_key(scope, identifier)
    now = time.monotonic()

    with _LOCK:
        _sweep_expired(now)
        # Honor Django cache.clear() in tests & admin resets by storing a sentinel marker
        sentinel_key = f'{key}:ts'
        cached_count = cache.get(sentinel_key)
        if cached_count is None:
            _MEMORY_WINDOWS.pop(key, None)

        timestamps = [t for t in _MEMORY_WINDOWS.get(key, []) if now - t < window_seconds]
        if len(timestamps) >= limit:
            oldest = timestamps[0]
            retry_after = max(1, math.ceil(window_seconds - (now - oldest)))
            _MEMORY_WINDOWS[key] = timestamps
            return (False, 0, retry_after)

        timestamps.append(now)
        _MEMORY_WINDOWS[key] = timestamps
        cache.set(sentinel_key, len(timestamps), timeout=window_seconds)
        return (True, max(0, limit - len(timestamps)), 0)


def reset_rate_limit(scope: str, identifier: str) -> None:
    key = _rate_key(scope, identifier)
    with _LOCK:
        _MEMORY_WINDOWS.pop(key, None)
        cache.delete(f'{key}:ts')


def rate_limited_response(message: str, retry_after: int) -> Response:
    resp = Response(
        {
            'error': message,
            'code': 'RATE_LIMITED',
            'retryAfter': int(max(1, retry_after)),
        },
        status=status.HTTP_429_TOO_MANY_REQUESTS,
    )
    resp['Retry-After'] = str(int(max(1, retry_after)))
    return resp


class _BaseClientThrottle(SimpleRateThrottle):
    def get_cache_key(self, request, view):
        ident = get_client_ip(request)
        return self.cache_format % {'scope': self.scope, 'ident': ident}


class PublicReadThrottle(_BaseClientThrottle):
    scope = 'public_read'


class PaymentOrderThrottle(_BaseClientThrottle):
    scope = 'payment_order'


class PaymentActionThrottle(_BaseClientThrottle):
    scope = 'payment_action'


class WebhookThrottle(_BaseClientThrottle):
    scope = 'webhook'


class CertVerifyThrottle(_BaseClientThrottle):
    scope = 'cert_verify'


class PortalActionThrottle(_BaseClientThrottle):
    scope = 'portal_action'


class AdminActionThrottle(_BaseClientThrottle):
    scope = 'admin_action'
