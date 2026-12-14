"use server";

import { apiGet, apiPost } from "@/lib/apiClient";
import type { ApiResult } from "@/lib/apiError";

export interface SubscriptionStatus {
  plan: string;
  isSubscribed: boolean;
  subscribedAt: string | null;
}

export async function getSubscription(): Promise<ApiResult<SubscriptionStatus>> {
  return apiGet<SubscriptionStatus>("/api/subscription", "Could not load subscription.");
}

export async function createCheckoutSession(): Promise<ApiResult<{ url: string }>> {
  return apiPost<{ url: string }>("/api/subscription/checkout");
}

export async function createPortalSession(): Promise<ApiResult<{ url: string }>> {
  return apiPost<{ url: string }>("/api/subscription/portal");
}
