from django.db import OperationalError
from rest_framework import status
from rest_framework.exceptions import Throttled
from rest_framework.response import Response
from rest_framework.views import exception_handler


def custom_exception_handler(exc, context):
    """
    Translates rate-limit throttling and transient database busy/lock errors
    into clean, friendly JSON responses with Retry-After headers.
    """
    if isinstance(exc, Throttled):
        wait = int(exc.wait or 15) + 1
        resp = Response(
            {
                'error': f'High traffic right now. Please wait {wait} seconds and try again.',
                'code': 'RATE_LIMITED',
                'retryAfter': wait,
            },
            status=status.HTTP_429_TOO_MANY_REQUESTS,
        )
        resp['Retry-After'] = str(wait)
        return resp

    if isinstance(exc, OperationalError):
        msg = str(exc).lower()
        if 'locked' in msg or 'busy' in msg:
            resp = Response(
                {
                    'error': 'Server is handling many checkout requests right now. Please retry in 3 seconds.',
                    'code': 'DB_BUSY',
                    'retryAfter': 3,
                },
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )
            resp['Retry-After'] = '3'
            return resp

    return exception_handler(exc, context)
