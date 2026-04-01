import { env } from "@/config/env";
import { ApiError } from "./apiError";

type RequestConfig = {
  headers?: HeadersInit;
  signal?: AbortSignal;
  params?: Record<string, string | number | boolean | undefined>;
  /** Next.js / standard fetch cache (ISR, Data Cache). See https://nextjs.org/docs/app/building-your-application/caching#fetch */
  cache?: RequestCache;
  /** Next.js Data Cache: `revalidate`, `tags` for `revalidateTag` / `updateTag`. */
  next?: NextFetchRequestConfig;
};

function toUrl(path: string, params?: RequestConfig["params"]): string {
  let href: string;
  if (path.startsWith("http://") || path.startsWith("https://")) {
    href = path;
  } else {
    const base = (env.apiUrl ?? "").replace(/\/$/, "");
    const segment = path.startsWith("/") ? path : `/${path}`;
    href = base ? `${base}${segment}` : segment;
  }

  const url = new URL(
    href,
    typeof window !== "undefined"
      ? window.location.origin
      : "http://localhost:3000"
  );

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) url.searchParams.set(key, String(value));
    }
  }

  return url.toString();
}

async function parseBody(response: Response): Promise<unknown> {
  if (response.status === 204) return undefined;
  const ct = response.headers.get("content-type") ?? "";
  if (ct.includes("application/json")) {
    const text = await response.text();
    if (!text) return undefined;
    try {
      return JSON.parse(text) as unknown;
    } catch {
      return text;
    }
  }
  return response.text();
}

function messageFromPayload(data: unknown, fallback: string): string {
  if (
    typeof data === "object" &&
    data !== null &&
    "message" in data &&
    typeof (data as { message: unknown }).message === "string"
  ) {
    return (data as { message: string }).message;
  }
  return fallback;
}

async function request<T>(
  method: string,
  url: string,
  options: { body?: unknown } & RequestConfig = {}
): Promise<T> {
  const { body, headers: extraHeaders, signal, params, cache, next } = options;
  const headers = new Headers(extraHeaders);

  const init: RequestInit = {
    method,
    headers,
    signal,
    ...(cache !== undefined && { cache }),
    ...(next !== undefined && { next }),
  };

  if (body !== undefined && method !== "GET" && method !== "HEAD") {
    headers.set("Content-Type", "application/json");
    init.body = JSON.stringify(body);
  }

  let response: Response;
  try {
    response = await fetch(toUrl(url, params), init);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Network error";
    throw new ApiError(message, undefined, undefined);
  }

  const data = await parseBody(response);

  if (!response.ok) {
    const message = messageFromPayload(
      data,
      response.statusText || "Unexpected API error"
    );
    throw new ApiError(message, response.status, data);
  }

  return data as T;
}

export async function get<T = unknown>(
  url: string,
  config?: RequestConfig
): Promise<T> {
  return request<T>("GET", url, config ?? {});
}

export async function post<T = unknown, B = unknown>(
  url: string,
  body?: B,
  config?: RequestConfig
): Promise<T> {
  return request<T>("POST", url, { ...config, body });
}

export async function put<T = unknown, B = unknown>(
  url: string,
  body?: B,
  config?: RequestConfig
): Promise<T> {
  return request<T>("PUT", url, { ...config, body });
}

export async function patch<T = unknown, B = unknown>(
  url: string,
  body?: B,
  config?: RequestConfig
): Promise<T> {
  return request<T>("PATCH", url, { ...config, body });
}

export async function del<T = unknown>(
  url: string,
  config?: RequestConfig
): Promise<T> {
  return request<T>("DELETE", url, config ?? {});
}

/** Drop-in style helper if you prefer `api.get` over the `get` export. */
export const api = {
  get: <T = unknown>(url: string, config?: RequestConfig) =>
    get<T>(url, config),
  post: <T = unknown, B = unknown>(
    url: string,
    body?: B,
    config?: RequestConfig
  ) => post<T, B>(url, body, config),
  put: <T = unknown, B = unknown>(
    url: string,
    body?: B,
    config?: RequestConfig
  ) => put<T, B>(url, body, config),
  patch: <T = unknown, B = unknown>(
    url: string,
    body?: B,
    config?: RequestConfig
  ) => patch<T, B>(url, body, config),
  delete: <T = unknown>(url: string, config?: RequestConfig) =>
    del<T>(url, config),
};
