import { AppShell } from "@/components/AppShell";
import { AdsBoostPanel } from "@/components/AdsBoostPanel";
import { SmmCalculator } from "@/components/SmmCalculator";
import { Panel } from "@/components/ui";
import { growthReport, topPosts } from "@/lib/mock-data";

export default function BoostPage() {
  return (
    <AppShell>
      <div className="mx-auto grid max-w-7xl gap-5 px-5 py-8 sm:px-8 lg:grid-cols-[1fr_380px]">
        <Panel>
          <h1 className="font-display text-4xl font-black">TikTok Ads boost</h1>
          <p className="mt-3 text-muted">Tokpulse recommends the strongest post to promote and tracks outbound affiliate clicks.</p>
          <div className="mt-8 grid gap-3">
            {topPosts.map((post) => (
              <div key={post.id} className="flex flex-col justify-between gap-3 rounded-lg border border-line bg-white/[0.03] p-4 sm:flex-row sm:items-center">
                <div>
                  <p className="font-bold">{post.caption}</p>
                  <p className="mt-1 text-sm text-muted">AI score {post.ai_score} - Video ID {post.id}</p>
                </div>
                <span className="rounded-md bg-mint/10 px-3 py-2 text-sm font-bold text-mint">{post.grade}</span>
              </div>
            ))}
          </div>
        </Panel>
        <AdsBoostPanel recommendation={growthReport.ads_recommendation} />
        <div className="lg:col-span-2">
          <SmmCalculator />
        </div>
      </div>
    </AppShell>
  );
}
