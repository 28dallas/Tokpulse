import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  const body = (await request.json()) as { budget?: number; tiktok_video_id?: string };
  const baseUrl = process.env.TIKTOK_ADS_AFFILIATE_URL ?? "https://ads.tiktok.com/i18n/signup";
  const url = new URL(baseUrl);
  url.searchParams.set("utm_source", "tokpulse");
  url.searchParams.set("utm_medium", "affiliate");
  url.searchParams.set("utm_campaign", `boost_${body.budget ?? 7}_usd`);

  const supabase = createSupabaseAdminClient();
  if (supabase) {
    await supabase.from("ads_clicks").insert({
      tiktok_video_id: body.tiktok_video_id,
      affiliate_url: url.toString(),
      utm_campaign: `boost_${body.budget ?? 7}_usd`
    });
  }

  return NextResponse.json({ url: url.toString() });
}
