const API_BASE = 'http://localhost:8088';

export function getStoredAuth() {
  try {
    const raw = localStorage.getItem('ims_auth');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveAuth(auth) {
  localStorage.setItem('ims_auth', JSON.stringify(auth));
}

export function clearAuth() {
  localStorage.removeItem('ims_auth');
}

export async function apiRequest(path, options = {}) {
  const auth = getStoredAuth();
  const headers = {
    'Content-Type': 'application/json',
    ...(auth?.token ? { Authorization: `Bearer ${auth.token}` } : {}),
    ...(options.headers || {})
  };

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  if (res.status === 204) return null;

  const text = await res.text();
  const data = text ? JSON.parse(text) : null;

  if (!res.ok) {
    const fieldMsg = data?.fieldErrors ? Object.values(data.fieldErrors).join(', ') : null;
    throw new Error(fieldMsg || data?.message || data?.error || `Request failed (${res.status})`);
  }
  return data;
}
