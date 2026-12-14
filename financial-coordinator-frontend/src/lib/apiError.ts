export type ApiError = {
  message?: string;
  errorCode?: string;
  statusCode?: number;
  validationErrors?: Record<string, string[]>;
};

export type AuthApiError = ApiError;

/**
 * The result of one API call. A discriminated union on `ok`, so `if (!result.ok)`
 * narrows to the error fields and the success branch has `data` without a null check.
 *
 * Expected failures are returned rather than thrown, per the Next.js guidance to
 * "model expected errors as return values" -- a thrown message is replaced with
 * generic boilerplate in production builds.
 */
export interface ApiFailure {
  ok: false;
  error: string;
  errorCode?: string;
  validationErrors?: Record<string, string[]>;
}

export type ApiResult<T> = { ok: true; data: T } | ApiFailure;

export function parseApiError(body: unknown): ApiError | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  const pick = (camel: string, pascal: string) => b[camel] ?? b[pascal];

  const message = pick("message", "Message");
  const errorCode = pick("errorCode", "ErrorCode");
  const statusCode = pick("statusCode", "StatusCode");
  const validationErrors = pick("validationErrors", "ValidationErrors");

  return {
    message: typeof message === "string" ? message : undefined,
    errorCode: typeof errorCode === "string" ? errorCode : undefined,
    statusCode: typeof statusCode === "number" ? statusCode : undefined,
    validationErrors:
      validationErrors && typeof validationErrors === "object"
        ? (validationErrors as Record<string, string[]>)
        : undefined,
  };
}

/**
 * Reads an error body off a non-OK Response.
 *
 * Never throws: a 401 from the backend's [Authorize] filter is rejected by the JWT
 * middleware before GlobalExceptionHandlingMiddleware runs, so the body is empty and
 * `response.json()` would throw a SyntaxError instead of yielding our message.
 */
export async function readApiError(response: Response): Promise<ApiError> {
  if (response.status === 401) {
    return {
      message: "Your session has expired. Please sign in again.",
      errorCode: "UNAUTHORIZED",
      statusCode: 401,
    };
  }

  const parsed = parseApiError(await response.json().catch(() => null));
  return parsed ?? { statusCode: response.status };
}

export function extractAuthApiError(rawErrorObject: unknown): ApiError | null {
  const authErrorObject = rawErrorObject as { cause?: { err?: { message?: string } }; message?: string };
  const errorObject = authErrorObject?.cause?.err?.message ?? authErrorObject?.message;

  if (!errorObject) return null;
  try {
    return parseApiError(JSON.parse(errorObject));
  } catch {
    return null;
  }
}

export function toCamelCase(name: string): string {
  return name.length > 0 ? name.charAt(0).toLowerCase() + name.slice(1) : name;
}
