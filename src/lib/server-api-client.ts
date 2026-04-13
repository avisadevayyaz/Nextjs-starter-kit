import { getServerAccessToken } from "@/config/server-jwt";

const BASE_URL: string = process.env.NEXT_PUBLIC_URL || "";

type ServerRequestConfig = {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  headers?: Record<string, string>;
  body?: unknown;
  requireAuth?: boolean;
};

export async function serverRequest<T>(
  endpoint: string,
  config: ServerRequestConfig = {},
): Promise<T> {
  const { method = "GET", headers = {}, body, requireAuth = true } = config;

  const url = endpoint.startsWith("http") ? endpoint : `${BASE_URL}${endpoint}`;
  console.log("url", url);

  const token = requireAuth ? await getServerAccessToken() : null;
  console.log("token", token);
  const requestHeaders: HeadersInit = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
    ...headers,
  };

  let finalBody: BodyInit | undefined;
  if (body instanceof FormData) {
    finalBody = body;
    delete (requestHeaders as Record<string, string>)["Content-Type"];
  } else if (body !== null && body !== undefined) {
    finalBody = typeof body === "string" ? body : JSON.stringify(body);
  }

  const response = await fetch(url, {
    method,
    headers: requestHeaders,
    body: finalBody,
    cache: "no-store",
  });

  if (!response.ok) {
    let errorData: unknown;
    try {
      errorData = await response.json();
    } catch {
      errorData = null;
    }

    throw {
      status: response.status,
      message: (errorData as { message?: string })?.message || "Request failed",
      data: errorData,
    };
  }

  if (response.status === 204) {
    return {} as T;
  }

  return (await response.json()) as T;
}
