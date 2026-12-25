import { Suspense } from "react";
import { Chat } from "@/components/chat/chat";

export default function ChatPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <section className="space-y-4 p-4">
      <h1 className="text-2xl font-bold">Room chat</h1>
      <Suspense fallback={<p>Loading chat...</p>}>
        <RoomChat params={params} />
      </Suspense>
    </section>
  );
}

async function RoomChat({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <Chat roomId={id} />;
}