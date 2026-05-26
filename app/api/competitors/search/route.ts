import { NextResponse } from "next/server";
import { creatorProfile, growthReport } from "@/lib/mock-data";
import type { CompetitorSuggestion } from "@/lib/types";

function normalizeHandle(value: string) {
  const handle = value.trim().replace(/^@+/, "").replace(/[^\w.]/g, "").slice(0, 24);
  return handle ? `@${handle}` : "@competitor";
}

function buildCompetitor(handle: string): CompetitorSuggestion {
  const known = growthReport.competitor_suggestions.find((item) => item.handle.toLowerCase() === handle.toLowerCase());
  if (known) return known;

  const seed = handle.split("").reduce((total, char) => total + char.charCodeAt(0), 0);
  const followers = `${Math.max(18, seed % 210)}K`;
  const engagement = `${(5 + (seed % 47) / 10).toFixed(1)}%`;

  return {
    handle,
    followers,
    engagement,
    reason: `${handle} appears close to your ${creatorProfile.niche.toLowerCase()} audience and is useful for hook, format, and collab benchmarking.`,
    action: seed % 2 === 0 ? "compare" : "collab"
  };
}

export async function POST(request: Request) {
  const { handle } = (await request.json()) as { handle?: string };
  const normalizedHandle = normalizeHandle(handle ?? "");
  const competitor = buildCompetitor(normalizedHandle);

  return NextResponse.json({
    competitor,
    gap_analysis: {
      summary: `${creatorProfile.handle} has stronger consistency, while ${competitor.handle} is a useful benchmark for packaging, creator prompts, and comment-led follow-ups.`,
      opportunities: [
        "Rewrite your next three hooks in the competitor's punchier style, but keep your local proof points.",
        "Create one stitch-friendly prompt this week to increase collab surface area.",
        "Compare hashtag clusters and keep only tags that map to search intent."
      ]
    }
  });
}
