import { getUsage, type UsageResponse } from "@/actions/chat";
import { getConversations, type ConversationSummary } from "@/actions/conversations";
import type { ApiFailure, ApiResult } from "@/lib/apiError";

export interface ChatPageData {
  usage: UsageResponse;
  conversations: ConversationSummary[];
}


export async function loadChatPageData(): Promise<ApiResult<ChatPageData>> {
  const [usage, conversations] = await Promise.all([getUsage(), getConversations()]);

  if (!usage.ok) return usage satisfies ApiFailure;
  if (!conversations.ok) return conversations satisfies ApiFailure;

  return { ok: true, data: { usage: usage.data, conversations: conversations.data } };
}
