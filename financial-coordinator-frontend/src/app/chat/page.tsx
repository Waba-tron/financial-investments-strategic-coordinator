import ChatLoadFailure from "@/components/chat/ChatLoadFailure";
import CheckoutBanner from "@/components/chat/CheckoutBanner";
import ChatWorkspace from "@/components/chat/ChatWorkspace";
import { loadChatPageData } from "@/lib/chatPageData";

export default async function ChatPage({
  searchParams,
}: {
  searchParams: Promise<{ subscribed?: string }>;
}) {


  const chatData = loadChatPageData();
  const { subscribed } = await searchParams;
  const chat = await chatData;

  if (!chat.ok) return <ChatLoadFailure failure={chat} />;

  const status = subscribed === "true" ? "success" : subscribed === "false" ? "canceled" : null;

  return (
    <>
      {status && <CheckoutBanner status={status} />}
      <ChatWorkspace
        initialUsage={chat.data.usage}
        initialConversations={chat.data.conversations}
      />
    </>
  );
}
