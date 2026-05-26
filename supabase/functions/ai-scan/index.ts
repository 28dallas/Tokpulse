import Anthropic from "npm:@anthropic-ai/sdk@0.30.1";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const system =
  "You are TokBoost AI, an expert TikTok growth analyst. You analyze creator profiles and provide actionable, data-driven growth advice. Always be specific, encouraging, and strategic. Return structured JSON only.";

Deno.serve(async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const anthropicKey = Deno.env.get("ANTHROPIC_API_KEY");

  if (!supabaseUrl || !serviceRoleKey || !anthropicKey) {
    return Response.json({ error: "Missing environment configuration" }, { status: 500 });
  }

  const input = await req.json();
  const anthropic = new Anthropic({ apiKey: anthropicKey });
  const supabase = createClient(supabaseUrl, serviceRoleKey);

  const prompt = `Analyze this TikTok creator profile and return a JSON growth report.

Creator data:
- Handle: ${input.handle}
- Followers: ${input.followers}
- Total likes: ${input.total_likes}
- Video count: ${input.video_count}
- Avg views per video: ${input.avg_views}
- Avg engagement rate: ${input.engagement_rate}%
- Niche: ${input.niche}
- Region: ${input.region}
- Top hashtags used: ${(input.hashtags ?? []).join(", ")}
- Posting frequency: ${input.posts_per_week} videos/week
- Last 5 video captions: ${(input.captions ?? []).join(" | ")}

Return structured JSON only.`;

  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 2400,
    temperature: 0.4,
    system,
    messages: [{ role: "user", content: prompt }]
  });

  const text = message.content.map((block) => (block.type === "text" ? block.text : "")).join("");
  const report = JSON.parse(text);

  if (input.user_id) {
    await supabase.from("growth_reports").insert({
      user_id: input.user_id,
      week_start: new Date().toISOString().slice(0, 10),
      score: report.overall_score,
      suggestions_json: report.suggestions,
      competitors_json: report.competitor_suggestions,
      trends_json: report.trend_opportunities
    });
  }

  return Response.json({ report });
});
