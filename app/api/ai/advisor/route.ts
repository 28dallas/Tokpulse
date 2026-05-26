import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { creatorProfile, growthReport, topPosts } from "@/lib/mock-data";
type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export async function POST(request: Request) {
  const { messages = [] } = (await request.json()) as { messages?: ChatMessage[] };
  const userMessages = messages.filter((message) => message.role === "user" && message.content.trim());

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({
      reply:
        "Based on the demo scan, post in the 7PM-9PM EAT window and lead with the finished look first. Your strongest immediate move is a Nairobi beauty test because it matches both your niche and current trend alerts."
    });
  }

  if (userMessages.length === 0) {
    return NextResponse.json({ reply: "Ask me a TikTok growth question and I will use your latest scan to answer." });
  }

  try {
    const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    const context = `Creator context: ${JSON.stringify({ creatorProfile, growthReport, topPosts })}`;
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 800,
      temperature: 0.5,
      system: `You are Tokpulse AI, a practical TikTok growth advisor. Be concise, specific, encouraging, and strategic. Use this creator context when relevant: ${context}`,
      messages: [
        {
          role: "user",
          content: userMessages
            .slice(-8)
            .map((message) => message.content)
            .join("\n\n")
        }
      ]
    });

    const reply = response.content.map((block) => (block.type === "text" ? block.text : "")).join("");
    return NextResponse.json({ reply });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Claude advisor failed" },
      { status: 500 }
    );
  }
}
