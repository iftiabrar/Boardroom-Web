"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Message } from "@/lib/types";

// Sample data until the API helper is ready
const sample: Message[] = [
  { id: "1", sender_name: "Faiza", body: "Hi everyone", is_edited: false },
  { id: "2", sender_name: "Rokon", body: "Starting the tree diagram", is_edited: true },
];

export function Chat({ roomId }: { roomId: string }) {
  const [messages, setMessages] = useState(sample);
  const [text, setText] = useState("");

  return (
    <div className="flex h-96 flex-col gap-3 rounded-xl border bg-card p-4" data-room={roomId}>
      <ul className="flex-1 space-y-2 overflow-y-auto">
        {messages.length === 0 && <li className="text-muted-foreground">No messages yet</li>}
        {messages.map((m) => (
          <li key={m.id} className="break-words">
            <b>{m.sender_name}</b> {m.body}
            {m.is_edited && <span className="text-xs text-muted-foreground"> (edited)</span>}
          </li>
        ))}
      </ul>
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (!text.trim()) return;
          setMessages([...messages, { id: crypto.randomUUID(), sender_name: "You", body: text.trim(), is_edited: false }]);
          setText("");
        }}
      >
        <Input aria-label="Message the room" placeholder="Message" maxLength={1000} value={text} onChange={(e) => setText(e.target.value)} />
        <Button type="submit">Send</Button>
      </form>
    </div>
  );
}