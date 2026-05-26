import { NextResponse } from "next/server";
import { creatorProfile, topPosts } from "@/lib/mock-data";

export async function POST(request: Request) {
  const { handle } = (await request.json()) as { handle?: string };

  return NextResponse.json({
    profile: {
      ...creatorProfile,
      handle: handle?.startsWith("@") ? handle : `@${handle ?? "aminacreates"}`
    },
    videos: topPosts,
    source: "mock-public-api"
  });
}
