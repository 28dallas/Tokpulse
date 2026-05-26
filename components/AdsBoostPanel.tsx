"use client";

import { useState } from "react";
import { Megaphone, MousePointerClick } from "lucide-react";
import { Button } from "@/components/ui";
import type { AdsRecommendation } from "@/lib/types";

export function AdsBoostPanel({ recommendation }: { recommendation: AdsRecommendation }) {
  const [budget, setBudget] = useState(recommendation.recommended_budget_usd_per_day);

  const openAffiliate = async () => {
    const res = await fetch("/api/ads/click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ budget, tiktok_video_id: recommendation.best_video_to_boost })
    });
    const data = (await res.json()) as { url: string };
    window.open(data.url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="rounded-lg border border-pink/25 bg-pink/10 p-5">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-pink/20 text-pink">
          <Megaphone size={20} />
        </span>
        <div>
          <h3 className="font-display text-xl font-black">Boost recommended</h3>
          <p className="mt-1 text-sm text-muted">{recommendation.expected_extra_views}</p>
        </div>
      </div>
      <label className="mt-5 block text-sm font-bold" htmlFor="budget">
        Daily budget: ${budget}
      </label>
      <input
        id="budget"
        min={3}
        max={50}
        value={budget}
        onChange={(event) => setBudget(Number(event.target.value))}
        className="mt-3 w-full accent-pink"
        type="range"
      />
      <Button onClick={openAffiliate} className="mt-5 w-full bg-pink text-white hover:bg-pink/80">
        <MousePointerClick size={16} /> Boost post with TikTok Ads
      </Button>
    </div>
  );
}
