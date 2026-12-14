"use client";

import { sendChatMessage, type UsageResponse } from "@/actions/chat";
import {
  deleteConversation,
  getConversationById,
  type ConversationSummary,
} from "@/actions/conversations";
import ChatBot, { type ChatMessage } from "@/components/chat/ChatBot";
import ChatSidebar from "@/components/chat/ChatSidebar";
import { Box } from "@mui/material";
import { useState } from "react";

interface ChatWorkspaceProps {
  initialUsage: UsageResponse;
  initialConversations: ConversationSummary[];
}

export default function ChatWorkspace({ initialUsage, initialConversations }: ChatWorkspaceProps) {
  const [usage, setUsage] = useState<UsageResponse>(initialUsage);
  const [conversations, setConversations] = useState<ConversationSummary[]>(initialConversations);
  const [activeId, setActiveId] = useState<number | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [quotaReached, setQuotaReached] = useState(false);

  const startNewChat = () => {
    setActiveId(null);
    setMessages([]);
    setError(null);
  };

  const selectConversation = async (id: number) => {
    if (id === activeId) return;
    setActiveId(id);
    setError(null);
    setLoading(true);
    try {
      const result = await getConversationById(id);

      if (!result.ok) {
        setError(result.error);
        setMessages([]);
        return;
      }

      setMessages(result.data.messages.map((m) => ({ role: m.role, content: m.content })));
    } catch {
      setError("Could not reach the server. Please try again.");
      setMessages([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async (message: string) => {
    setError(null);
    setSending(true);
    setMessages((prev) => [...prev, { role: "user", content: message }]);

    const result = await sendChatMessage(message, activeId ?? undefined);
    setSending(false);

    if (!result.ok) {
      setMessages((prev) => prev.slice(0, -1));

      if (result.errorCode === "QUOTA_EXCEEDED") {
        setQuotaReached(true);
      }
      setError(result.error);
      return;
    }

    const data = result.data;

    setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    setActiveId(data.conversationId);
    setUsage((prev) => ({
      ...prev,
      callsUsed: data.callsUsed,
      callsRemaining: data.callsRemaining,
    }));


    setConversations((conversations) => {

      const summary: ConversationSummary = {
        id: data.conversationId,
        title: data.title,
        updatedDate: new Date().toISOString(),
      };

      return [summary, ...conversations.filter((c) => c.id !== data.conversationId)];

    });
  };

  const handleDelete = async (id: number) => {

    const result = await deleteConversation(id);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setConversations((prev) => prev.filter((c) => c.id !== id));

    if (id === activeId) {
      startNewChat();
    }

  };

  return (
    <Box
      sx={{
        display: "flex",
        height: "calc(100vh - 140px)",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        overflow: "hidden",
      }}
    >
      <ChatSidebar
        usage={usage}
        conversations={conversations}
        activeId={activeId}
        onNewChat={startNewChat}
        selectConversation={selectConversation}
        onDelete={handleDelete}
      />
      <ChatBot
        messages={messages}
        sending={sending}
        loading={loading}
        error={error}
        quotaReached={quotaReached}
        handleSendMessage={handleSendMessage}
      />
    </Box>
  );
}
