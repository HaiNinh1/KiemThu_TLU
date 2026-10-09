import { handleApiError } from "@/lib/error-handler";

export const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

/** Success envelope used by every backend route: `{ data: T }`. */
export interface ApiResponse<T> {
  data: T;
}

/**
 * Thrown for non-2xx responses (and network failures, with status 0).
 * `value` is the parsed response body, e.g. `{ type: "toast", error }`.
 */
export class ApiError extends Error {
  status: number;
  value: unknown;

  constructor(status: number, value: unknown) {
    super(`Request failed with status ${status}`);
    this.name = "ApiError";
    this.status = status;
    this.value = value;
  }
}

type QueryValue = string | number | boolean | null | undefined;

interface RequestOptions {
  query?: Record<string, QueryValue>;
  body?: unknown;
  /**
   * By default errors are passed through `handleApiError` (toast / 401 redirect) and the
   * resulting `ApiResponseError` is thrown. With `silent`, the raw `ApiError` is thrown instead.
   */
  silent?: boolean;
}

function buildUrl(path: string, query?: Record<string, QueryValue>): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== null && value !== "") {
      params.append(key, String(value));
    }
  }
  const qs = params.toString();
  return `${API_BASE_URL}${path}${qs ? `?${qs}` : ""}`;
}

async function parseBody(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

async function request<T>(method: string, path: string, options: RequestOptions = {}): Promise<T> {
  const { query, body, silent } = options;
  const isFormData = body instanceof FormData;

  let response: Response;
  try {
    response = await fetch(buildUrl(path, query), {
      method,
      credentials: "include",
      headers:
        isFormData || body === undefined ? undefined : { "Content-Type": "application/json" },
      body: isFormData ? body : body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    const error = new ApiError(0, { error: "Không thể kết nối đến máy chủ" });
    throw silent ? error : handleApiError(error);
  }

  const value = await parseBody(response);
  if (!response.ok) {
    const error = new ApiError(response.status, value);
    throw silent ? error : handleApiError(error);
  }
  return value as T;
}

type CallOptions = Omit<RequestOptions, "body">;

export const api = {
  get: <T>(path: string, options?: CallOptions) => request<T>("GET", path, options),
  post: <T>(path: string, body?: unknown, options?: CallOptions) =>
    request<T>("POST", path, { ...options, body }),
  put: <T>(path: string, body?: unknown, options?: CallOptions) =>
    request<T>("PUT", path, { ...options, body }),
  patch: <T>(path: string, body?: unknown, options?: CallOptions) =>
    request<T>("PATCH", path, { ...options, body }),
  delete: <T>(path: string, options?: CallOptions) => request<T>("DELETE", path, options),
  upload: <T>(path: string, formData: FormData, options?: CallOptions) =>
    request<T>("POST", path, { ...options, body: formData }),
};
