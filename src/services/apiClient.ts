const API_BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ||
  (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') ||
  (import.meta.env.DEV ? '/api/v1' : 'https://api.hopkid.hariharibol.com/api/v1');

export const API_ORIGIN = API_BASE.replace(/\/api\/v1\/?$/, '');

const TOKEN_KEY = 'hopkid_web_access_token';
const REFRESH_KEY = 'hopkid_web_refresh_token';
const AUTH_FLAG_KEY = 'hopkid_web_auth';
const PROFILE_KEY = 'hopkid_web_profile';
export const WEB_SESSION_EXPIRED_EVENT = 'hopkid:web-session-expired';
export const WEB_SESSION_EXPIRED_NOTICE_KEY = 'hopkid_web_session_expired_notice';
export const SESSION_EXPIRED_MESSAGE = 'Your session has expired. Please log in again.';

export function resolveMediaUrl(url?: string | null): string {
  if (!url) return '/images/hero-kids.jpg';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('/images/')) {
    return url;
  }
  return `${API_ORIGIN}${url.startsWith('/') ? '' : '/'}${url}`;
}

export function getWebAccessToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setWebAccessToken(token: string | null): void {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore
  }
}

export function getWebRefreshToken(): string | null {
  try {
    return localStorage.getItem(REFRESH_KEY);
  } catch {
    return null;
  }
}

export function setWebRefreshToken(token: string | null): void {
  try {
    if (token) localStorage.setItem(REFRESH_KEY, token);
    else localStorage.removeItem(REFRESH_KEY);
  } catch {
    // ignore
  }
}

let refreshPromise: Promise<string | null> | null = null;
let logoutInProgress = false;

export function clearWebSession(redirectToLogin = false, message = SESSION_EXPIRED_MESSAGE): void {
  if (logoutInProgress) return;
  logoutInProgress = true;
  setWebAccessToken(null);
  setWebRefreshToken(null);
  try {
    localStorage.removeItem(AUTH_FLAG_KEY);
    localStorage.removeItem(PROFILE_KEY);
    if (redirectToLogin) {
      sessionStorage.setItem(WEB_SESSION_EXPIRED_NOTICE_KEY, message);
    }
  } catch {
    // ignore
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(WEB_SESSION_EXPIRED_EVENT, { detail: { message } }));
    if (redirectToLogin && window.location.pathname !== '/login') {
      window.location.href = '/login';
    }
  }
  setTimeout(() => {
    logoutInProgress = false;
  }, 500);
}

async function tryRefreshWebToken(): Promise<string | null> {
  const refreshToken = getWebRefreshToken();
  if (!refreshToken) return null;

  if (!refreshPromise) {
    refreshPromise = (async () => {
      try {
        const res = await fetch(`${API_BASE}/auth/refresh`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refreshToken }),
        });
        if (!res.ok) return null;
        const json = await res.json();
        const nextAccess = json?.data?.accessToken;
        const nextRefresh = json?.data?.refreshToken;
        if (!nextAccess) return null;
        setWebAccessToken(nextAccess);
        if (nextRefresh) setWebRefreshToken(nextRefresh);
        return nextAccess;
      } catch {
        return null;
      } finally {
        refreshPromise = null;
      }
    })();
  }
  return refreshPromise;
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
  allowRetry = true
): Promise<T> {
  const token = getWebAccessToken();
  const headers = new Headers(options.headers || {});
  if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);

  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
      signal: options.signal || controller.signal,
    });
  } catch {
    throw new Error('Unable to connect. Check your internet connection.');
  } finally {
    clearTimeout(timer);
  }

  if (
    res.status === 401 &&
    !path.startsWith('/auth/login') &&
    !path.startsWith('/auth/register') &&
    !path.startsWith('/auth/refresh')
  ) {
    if (allowRetry) {
      const renewed = await tryRefreshWebToken();
      if (renewed) {
        return apiRequest<T>(path, options, false);
      }
    }
    clearWebSession(true, SESSION_EXPIRED_MESSAGE);
    throw new Error(SESSION_EXPIRED_MESSAGE);
  }

  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const serverMsg =
      json?.message ||
      json?.error ||
      (Array.isArray(json?.errors) && json.errors[0]?.message) ||
      '';
    const mappedByStatus: Record<number, string> = {
      400: serverMsg || 'Please enter valid login details.',
      401: 'Invalid mobile number/email or password.',
      403: serverMsg || 'Your account is inactive or access is restricted.',
      404: 'Authentication service is unavailable.',
      409: serverMsg || 'Account conflict. Please contact support.',
      429: 'Too many attempts. Please try again later.',
      500: 'Something went wrong. Please try again later.',
    };
    const msg =
      res.status >= 500
        ? 'Something went wrong. Please try again later.'
        : mappedByStatus[res.status] || serverMsg || `Request failed (${res.status})`;
    const err = new Error(msg) as Error & { status?: number };
    err.status = res.status;
    throw err;
  }

  return json as T;
}

export { API_BASE };
