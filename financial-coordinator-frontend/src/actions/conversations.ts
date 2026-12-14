"use server";

import { apiDelete, apiGet } from "@/lib/apiClient";
import type { ApiResult } from "@/lib/apiError";

export interface ConversationSummary {
  id: number;
  title: string;
  updatedDate: string;
}

export interface MessageDto {
  id: number;
  role: "user" | "assistant";
  content: string;
  createdDate: string;
}

export interface ConversationDetail {
  id: number;
  title: string;
  createdDate: string;
  updatedDate: string;
  messages: MessageDto[];
}

export async function getConversations(): Promise<ApiResult<ConversationSummary[]>> {
  return apiGet<ConversationSummary[]>("/api/conversations", "Could not load your conversations.");
}

export async function getConversationById(id: number): Promise<ApiResult<ConversationDetail>> {
  return apiGet<ConversationDetail>(`/api/conversations/${id}`, "Could not load this conversation.");
}

export async function deleteConversation(id: number): Promise<ApiResult<void>> {
  return apiDelete(`/api/conversations/${id}`, "Could not delete this conversation.");
}
