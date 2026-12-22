import type { z } from 'zod';
import { API_BASE } from '@/config/env';
import {
  clearWebSession,
  getWebAccessToken,
  getWebRefreshToken,
  SESSION_EXPIRED_MESSAGE,
  setWebAccessToken,
  setWebRefreshToken,
} from '@/lib/session';

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number
  ) {
    super(message);
  }
}

let refreshPromise: Promise<string | null> | null = null;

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

interface RequestSettings {
  /** Set only for a service other than the main API. */
  baseUrl?: string;
  /** False leaves out the customer's token, and a 401 then doesn't sign them out. */
  auth?: boolean;
  allowRetry?: boolean;
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
  { baseUrl = API_BASE, auth = true, allowRetry = true }: RequestSettings = {}
): Promise<T> {
  const token = auth ? getWebAccessToken() : null;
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
    res = await fetch(`${baseUrl}${path}`, {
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
    auth &&
    res.status === 401 &&
    !path.startsWith('/auth/login') &&
    !path.startsWith('/auth/register') &&
    !path.startsWith('/auth/refresh')
  ) {
    if (allowRetry) {
      const renewed = await tryRefreshWebToken();
      if (renewed) {
        return apiRequest<T>(path, options, { baseUrl, auth, allowRetry: false });
      }
    }
    clearWebSession(true, SESSION_EXPIRED_MESSAGE);
    throw new Error(SESSION_EXPIRED_MESSAGE);
  }

  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(errorMessage(path, res.status, json), res.status);
  }
  return json as T;
}

function errorMessage(path: string, status: number, json: any): string {
  const serverMsg: string =
    json?.message ||
    json?.error ||
    (Array.isArray(json?.errors) && json.errors[0]?.message) ||
    '';
  if (status >= 500) return 'Something went wrong. Please try again later.';
  if (status === 401 && path.startsWith('/auth/')) {
    return 'Invalid mobile number/email or password.';
  }
  if (status === 429) return 'Too many attempts. Please try again later.';
  if (status === 404 && path.startsWith('/auth/')) {
    return 'Authentication service is unavailable.';
  }
  return serverMsg || `Request failed (${status})`;
}

/** Calls the API and validates the `data` field of its reply against a schema. */
export async function apiData<S extends z.ZodType>(
  path: string,
  schema: S,
  options?: RequestInit
): Promise<z.output<S>> {
  const json = await apiRequest<{ data?: unknown }>(path, options);
  const parsed = schema.safeParse(json?.data);
  if (!parsed.success) {
    console.error(`Unexpected response from ${path}`, parsed.error.issues);
    throw new Error('We received an unexpected response. Please try again later.');
  }
  return parsed.data;
}

export const jsonBody = (method: string, body?: unknown): RequestInit => ({
  method,
  ...(body === undefined ? {} : { body: JSON.stringify(body) }),
});
