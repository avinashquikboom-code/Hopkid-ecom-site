const TOKEN_KEY = 'hopkid_web_access_token';
const REFRESH_KEY = 'hopkid_web_refresh_token';
const AUTH_FLAG_KEY = 'hopkid_web_auth';
const PROFILE_KEY = 'hopkid_web_profile';
export const WEB_SESSION_EXPIRED_EVENT = 'hopkid:web-session-expired';
export const WEB_SESSION_EXPIRED_NOTICE_KEY = 'hopkid_web_session_expired_notice';
export const SESSION_EXPIRED_MESSAGE = 'Your session has expired. Please log in again.';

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
