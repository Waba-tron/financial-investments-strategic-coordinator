"use server";

import { signIn } from "@/auth";
import { API_URL } from "@/lib/authHeaders";
import { extractAuthApiError, parseApiError } from "@/lib/apiError";
import { AuthError } from "next-auth";
import type { AuthActionResult } from "@/actions/login";

export async function registerAction(input: {
  email: string;
  password: string;
  displayName: string;
}): Promise<AuthActionResult> {
  const res = await fetch(`${API_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: input.email,
      password: input.password,
      displayName: input.displayName,
    }),
  });

  if (!res.ok) {
    const parsed = parseApiError(await res.json().catch(() => null));
    return {
      error: parsed?.message ?? "Registration failed.",
      validationErrors: parsed?.validationErrors,
    };
  }

  try {
    await signIn("credentials", {
      email: input.email,
      password: input.password,
      redirect: false,
    });
    return {};
  } catch (error) {
    if (error instanceof AuthError) {
      const parsed = extractAuthApiError(error);
      return {
        error: parsed?.message ?? "Registration succeeded, but sign-in failed.",
        validationErrors: parsed?.validationErrors,
      };
    }
    throw error;
  }
}
