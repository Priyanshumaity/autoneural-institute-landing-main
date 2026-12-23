const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || '').replace(/\/$/, '');

export function apiUrl(path) {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE}${normalized}`;
}

export async function apiFetch(path, { method = 'GET', body, token, isFormData = false } = {}) {
  const headers = {};
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  if (!isFormData && body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  const res = await fetch(apiUrl(path), {
    method,
    headers,
    cache: 'no-store',
    body: body === undefined ? undefined : isFormData ? body : JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));
  const headerRetry = res.headers.get('Retry-After');
  const retryAfter = headerRetry ? Number(headerRetry) : (data.retryAfter ?? null);
  return {
    ok: res.ok,
    status: res.status,
    data,
    retryAfter: Number.isFinite(retryAfter) ? retryAfter : null,
  };
}
