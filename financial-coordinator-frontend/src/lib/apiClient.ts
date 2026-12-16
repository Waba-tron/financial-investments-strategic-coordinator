import { parseApiError, type ApiFailure, type ApiResult } from "@/lib/apiError";
import { API_URL, authHeaders } from "@/lib/authHeaders";

async function toFailure(response: Response, fallbackError: string): Promise<ApiFailure> {
  const parsed = parseApiError(await response.json());

  return {
    ok: false,
    error: parsed?.message ?? fallbackError,
    errorCode: parsed?.errorCode,
    validationErrors: parsed?.validationErrors,
  };
}

export async function apiGet<T>(
  path: string,
  fallbackError = "Could not load this. Please try again.",
): Promise<ApiResult<T>> {

  const response = await fetch(`${API_URL}${path}`, {
    method: "GET",
    headers: await authHeaders(),
    cache: "no-store",
  });

  if (!response.ok) return toFailure(response, fallbackError);

  return { ok: true, data: (await response.json()) as T };
}

export async function apiPost<T>(
  path: string,
  body?: unknown,
  fallbackError = "Something went wrong. Please try again.",
): Promise<ApiResult<T>> {

  const response = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: await authHeaders(),
    body: JSON.stringify(body),
    cache: "no-store",
  });

  if (!response.ok) return toFailure(response, fallbackError);

  return { ok: true, data: (await response.json()) as T };
}

export async function apiDelete(
  path: string,
  fallbackError = "Could not delete this. Please try again.",
): Promise<ApiResult<void>> {
  
  const response = await fetch(`${API_URL}${path}`, {
    method: "DELETE",
    headers: await authHeaders(),
    cache: "no-store",
  });

  if (!response.ok) return toFailure(response, fallbackError);

  return { ok: true, data: undefined };
}
