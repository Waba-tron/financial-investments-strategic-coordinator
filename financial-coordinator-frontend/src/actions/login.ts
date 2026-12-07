"use server";

import { signIn } from "@/auth";
import { extractAuthApiError } from "@/lib/apiError";
import { AuthError } from "next-auth";

export interface AuthActionResult {
  error?: string;
  validationErrors?: Record<string, string[]>;
}

export async function loginAction(input: { email: string; password: string }): Promise<AuthActionResult> {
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
        error: parsed?.message ?? "Login failed.",
        validationErrors: parsed?.validationErrors,
      };
    }
    throw error;
  }
}
