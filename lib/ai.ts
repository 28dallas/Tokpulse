import Anthropic from "@anthropic-ai/sdk";
import type { GrowthReport } from "@/lib/types";

export const TOKBOOST_SYSTEM_PROMPT =
  "You are TokBoost AI, an expert TikTok growth analyst. You analyze creator profiles and provide actionable, data-driven growth advice. Always be specific, encouraging, and strategic. Return structured JSON only.";

export type CreatorScanInput = {
  handle: string;
  followers: number;
  total_likes: number;
  video_count: number;
  avg_views: number;
  engagement_rate: number;
  niche: string;
  region: string;
  hashtags: string[];
  posts_per_week: number;
  captions: string[];
};

export function buildGrowthPrompt(input: CreatorScanInput) {
  return `Analyze this TikTok creator profile and return a JSON growth report.

Creator data:
- Handle: ${input.handle}
- Followers: ${input.followers}
- Total likes: ${input.total_likes}
- Video count: ${input.video_count}
- Avg views per video: ${input.avg_views}
- Avg engagement rate: ${input.engagement_rate}%
- Niche: ${input.niche}
- Region: ${input.region}
- Top hashtags used: ${input.hashtags.join(", ")}
- Posting frequency: ${input.posts_per_week} videos/week
- Last 5 video captions: ${input.captions.join(" | ")}

Return a JSON object with exactly the requested TokBoost growth report structure.`;
}

export async function runClaudeGrowthScan(input: CreatorScanInput): Promise<GrowthReport> {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error("ANTHROPIC_API_KEY is not configured");
  }

  const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 2400,
    temperature: 0.4,
    system: TOKBOOST_SYSTEM_PROMPT,
    messages: [{ role: "user", content: buildGrowthPrompt(input) }]
  });

  const text = message.content
    .map((block) => (block.type === "text" ? block.text : ""))
    .join("")
    .trim();

  return JSON.parse(text) as GrowthReport;
}
