"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export function AIAdvisor() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Ask me what to post next, paste a caption, or sanity-check a boost budget." }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function sendMessage() {
    if (!input.trim()) return;
    const nextMessages = [...messages, { role: "user" as const, content: input }];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    const res = await fetch("/api/ai/advisor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: nextMessages })
    });
    const data = (await res.json()) as { reply?: string; error?: string };
    setMessages([...nextMessages, { role: "assistant", content: data.reply ?? data.error ?? "I could not reach the advisor API." }]);
    setIsLoading(false);
  }

  return (
    <div className="flex min-h-[620px] flex-col rounded-lg border border-line bg-surface">
      <div className="border-b border-line p-4">
        <h2 className="font-display text-2xl font-black">Tokpulse AI</h2>
        <p className="text-sm text-muted">Profile-aware creator strategy chat</p>
      </div>
      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={`max-w-[82%] rounded-lg p-3 text-sm leading-6 ${
              message.role === "assistant" ? "bg-white/5 text-white" : "ml-auto bg-violet text-white"
            }`}
          >
            {message.content}
          </div>
        ))}
        {isLoading ? <div className="rounded-lg bg-white/5 p-3 text-sm text-muted">Thinking...</div> : null}
      </div>
      <div className="flex gap-3 border-t border-line p-4">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") sendMessage();
          }}
          className="focus-ring min-w-0 flex-1 rounded-md border border-line bg-ink px-4 text-sm"
          placeholder="Should I post today?"
        />
        <Button onClick={sendMessage} disabled={isLoading}>
          <Send size={16} /> Send
        </Button>
      </div>
    </div>
  );
}
