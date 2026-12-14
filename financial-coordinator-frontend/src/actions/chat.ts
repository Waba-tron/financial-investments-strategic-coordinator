"use server";

import { apiGet, apiPost } from "@/lib/apiClient";
import type { ApiResult } from "@/lib/apiError";

export interface ChatResponse {
  reply: string;
  callsUsed: number;
  callsRemaining: number | null;
  conversationId: number;
  title: string;
}

export interface UsageResponse {
  plan: string;
  callsUsed: number;
  callsRemaining: number | null;
}

export async function sendChatMessage(
  message: string,
  conversationId?: number,
): Promise<ApiResult<ChatResponse>> {
  return apiPost<ChatResponse>("/api/chat", { message, conversationId }, "Error when sending chat.");
}

export async function getUsage(): Promise<ApiResult<UsageResponse>> {
  return apiGet<UsageResponse>("/api/chat/usage", "Could not load your usage.");
}
