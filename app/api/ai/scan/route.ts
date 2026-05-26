import { NextResponse } from "next/server";
import { growthReport } from "@/lib/mock-data";
import { runClaudeGrowthScan, type CreatorScanInput } from "@/lib/ai";

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<CreatorScanInput>;

  const input: CreatorScanInput = {
    handle: body.handle ?? "@aminacreates",
    followers: body.followers ?? 84200,
    total_likes: body.total_likes ?? 1300000,
    video_count: body.video_count ?? 248,
    avg_views: body.avg_views ?? 19435,
    engagement_rate: body.engagement_rate ?? 7.8,
    niche: body.niche ?? "Beauty tutorials",
    region: body.region ?? "Kenya",
    hashtags: body.hashtags ?? ["#KenyanBeauty", "#MakeupTok", "#NairobiCreator"],
    posts_per_week: body.posts_per_week ?? 6,
    captions: body.captions ?? [
      "I tested a KES 400 primer against my luxury base.",
      "Three mistakes making your foundation separate by lunch.",
      "GRWM for a Nairobi rooftop dinner using local finds."
    ]
  };

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ report: growthReport, source: "mock" });
  }

  try {
    const report = await runClaudeGrowthScan(input);
    return NextResponse.json({ report, source: "claude" });
  } catch (error) {
    return NextResponse.json(
      { report: growthReport, source: "mock", warning: error instanceof Error ? error.message : "Claude scan failed" },
      { status: 200 }
    );
  }
}
