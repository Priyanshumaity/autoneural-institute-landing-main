class SecurityHeadersMiddleware:
    """
    Adds defensive HTTP security headers without breaking iframe preview embedding.
    Prevents MIME sniffing, restricts unused browser APIs, and blocks caching of sensitive API data.
    """

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        response = self.get_response(request)
        response.setdefault('X-Content-Type-Options', 'nosniff')
        response.setdefault('Referrer-Policy', 'strict-origin-when-cross-origin')
        response.setdefault('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()')
        response.setdefault('Cross-Origin-Resource-Policy', 'same-site')

        path = request.path or ''
        if path.startswith('/api/admin') or path.startswith('/api/portal') or path.startswith('/api/payments') or path.startswith('/api/auth') or path.startswith('/api/faculty'):
            response['Cache-Control'] = 'no-store, no-cache, must-revalidate, private'
            response['Pragma'] = 'no-cache'

        return response
