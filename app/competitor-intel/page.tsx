import { Search } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { CompetitorCard } from "@/components/CompetitorCard";
import { Panel } from "@/components/ui";
import { creatorProfile, growthReport } from "@/lib/mock-data";

export default function CompetitorIntelPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <h1 className="font-display text-4xl font-black">Competitor intel</h1>
        <p className="mt-3 max-w-2xl text-muted">Search any handle, compare positioning, and get a Claude-generated gap analysis.</p>
        <Panel className="mt-8">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex h-12 flex-1 items-center gap-3 rounded-md border border-line bg-ink px-4">
              <Search size={18} className="text-muted" />
              <input className="focus-ring flex-1 bg-transparent text-sm" placeholder="@competitor" />
            </div>
            <button className="focus-ring rounded-md bg-white px-5 text-sm font-bold text-ink">Compare</button>
          </div>
        </Panel>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <Panel>
            <h2 className="font-display text-2xl font-black">Your account</h2>
            <div className="mt-5 grid grid-cols-3 gap-3 text-sm">
              <div className="rounded-md bg-white/5 p-4"><p className="text-muted">Handle</p><p className="font-bold">{creatorProfile.handle}</p></div>
              <div className="rounded-md bg-white/5 p-4"><p className="text-muted">Niche</p><p className="font-bold">{creatorProfile.niche}</p></div>
              <div className="rounded-md bg-white/5 p-4"><p className="text-muted">Engagement</p><p className="font-bold">{creatorProfile.engagementRate}%</p></div>
            </div>
            <p className="mt-5 text-sm leading-6 text-muted">
              Gap analysis: you win on consistency and local relevance, but competitors are earning more stitch traffic through creator prompts.
            </p>
          </Panel>
          <Panel>
            <h2 className="font-display text-2xl font-black">Top niche creators</h2>
            <div className="mt-5 space-y-3">
              {growthReport.competitor_suggestions.map((competitor) => (
                <CompetitorCard key={competitor.handle} competitor={competitor} />
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </AppShell>
  );
}
