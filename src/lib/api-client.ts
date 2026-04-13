import {
  getAccessToken,
  getRefreshToken,
  getUserId,
  saveJwtTokensToStorage,
} from "@/config/jwt";
import { handleError, type ApiError } from "./error-handler";
import { refreshTokenRoute } from "@/features/auth/api/routes";

type RequestConfig = {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  params?: Record<string, string | number | boolean>;
  headers?: Record<string, string>;
  requireAuth?: boolean;
  _isRetry?: boolean;
  userId?: string;
  body?: unknown;
};

const BASE_URL: string = process.env.NEXT_PUBLIC_URL || "";

const DEFAULT_HEADERS: Record<string, string> = {
  "Content-Type": "application/json",
};

let isRefreshing = false;

let refreshPromise: Promise<{
  accessToken: string;
  refreshToken: string;
} | null> | null = null;

async function refreshAccessToken(): Promise<{
  accessToken: string;
  refreshToken: string;
} | null> {
  const refreshTokenValue = getRefreshToken();
  const id = getUserId();

  if (!refreshTokenValue || !id) {
    return null;
  }

  try {
    const url = `${BASE_URL}${refreshTokenRoute}`;

    const payload = {
      token: refreshTokenValue,
      userId: id,
    };

    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      const data = await res.json();
      const { accessToken, refreshToken } = data?.data;

      if (accessToken && refreshToken) {
        saveJwtTokensToStorage(accessToken, refreshToken);
        return { accessToken, refreshToken };
      }
    }

    return null;
  } catch {
    return null;
  }
}

function buildURL(
  endpoint: string,
  params?: Record<string, string | number | boolean>,
): string {
  const url = new URL(endpoint, BASE_URL);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, String(value));
    });
  }

  return url.toString();
}

function buildHeaders(
  token: string | null,
  isFormData: boolean,
  userId?: string,
  customHeaders?: Record<string, string>,
): HeadersInit {
  if (isFormData) {
    const userId = getUserId();
    return {
      ...(userId && { userid: userId }),
      ...(token && { Authorization: `Bearer ${token}` }),
      ...customHeaders,
    };
  }

  return {
    ...DEFAULT_HEADERS,
    ...(token && { Authorization: `Bearer ${token}` }),
    ...customHeaders,
  };
}

function prepareBody(body: unknown): BodyInit | undefined {
  if (body instanceof FormData) {
    return body;
  }

  if (body === null || body === undefined) {
    return undefined;
  }

  if (typeof body === "string") {
    return body;
  }

  return JSON.stringify(body);
}

async function request<T>(
  endpoint: string,
  config: RequestConfig = {},
): Promise<T> {
  const {
    requireAuth = true,
    _isRetry = false,
    method = "GET",
    headers = {},
    userId,
    params,
    body,
  } = config;

  const url = buildURL(endpoint, params);

  const token = requireAuth ? getAccessToken() : null;

  const isFormData = body instanceof FormData;
  const isBodyString = typeof body === "string";

  const requestHeaders = buildHeaders(token, isFormData, userId, headers);

  const finalBody = prepareBody(body);

  try {
    const response = await fetch(url, {
      method,
      headers: requestHeaders,
      body: finalBody,
    });

    if (response.status === 401 && requireAuth && !_isRetry) {
      if (!isRefreshing) {
        isRefreshing = true;
        refreshPromise = refreshAccessToken();
      }

      const refreshResult = await refreshPromise;

      isRefreshing = false;
      refreshPromise = null;

      if (refreshResult) {
        return request<T>(endpoint, {
          ...config,
          _isRetry: true,
        });
      } else {
        if (typeof window !== "undefined") {
          window.dispatchEvent(new Event("session-expired"));
        }

        const error = handleError(401, {
          message: "Session expired - Please login again",
        });
        throw error as ApiError;
      }
    }

    if (!response.ok) {
      let errorData: unknown;
      try {
        errorData = await response.json();
      } catch {
        errorData = null;
      }

      const error = handleError(response.status, errorData);
      throw error as ApiError;
    }

    if (response.status === 204) {
      return {} as T;
    }

    return (await response.json()) as T;
  } catch (error) {
    if (error && typeof error === "object" && "status" in error) {
      throw error;
    }

    if (error instanceof TypeError && error.message === "Failed to fetch") {
      throw {
        status: 0,
        message: "Network Error - Please check your internet connection",
      } as ApiError;
    }

    throw {
      status: 500,
      message:
        error instanceof Error ? error.message : "An unexpected error occurred",
    } as ApiError;
  }
}

function get<T>(
  endpoint: string,
  params?: Record<string, string | number | boolean>,
  requireAuth = true,
): Promise<T> {
  return request<T>(endpoint, { method: "GET", params, requireAuth });
}

function post<T>(
  endpoint: string,
  body?: unknown,
  requireAuth = true,
): Promise<T> {
  return request<T>(endpoint, { method: "POST", body, requireAuth });
}

function put<T>(
  endpoint: string,
  body?: unknown,
  requireAuth = true,
): Promise<T> {
  return request<T>(endpoint, { method: "PUT", body, requireAuth });
}

function patch<T>(
  endpoint: string,
  body?: unknown,
  requireAuth = true,
): Promise<T> {
  return request<T>(endpoint, { method: "PATCH", body, requireAuth });
}

function deleteRequest<T>(endpoint: string, requireAuth = true): Promise<T> {
  return request<T>(endpoint, { method: "DELETE", requireAuth });
}

export const apiClient = {
  get,
  post,
  put,
  patch,
  request,
  delete: deleteRequest,
};

export default apiClient;
export type { ApiError };
