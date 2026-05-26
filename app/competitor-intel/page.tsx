import { AppShell } from "@/components/AppShell";
import { CompetitorSearch } from "@/components/CompetitorSearch";
import { ProGate } from "@/components/ProGate";
import { Panel } from "@/components/ui";
import { creatorProfile, growthReport } from "@/lib/mock-data";

export default function CompetitorIntelPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <ProGate title="Unlock competitor intel">
          <h1 className="font-display text-4xl font-black">Competitor intel</h1>
          <p className="mt-3 max-w-2xl text-muted">Search any handle, compare positioning, and get an AI-style gap analysis.</p>
          <Panel className="mt-8">
            <h2 className="font-display text-2xl font-black">Your account</h2>
            <div className="mt-5 grid grid-cols-3 gap-3 text-sm">
              <div className="rounded-md bg-white/5 p-4"><p className="text-muted">Handle</p><p className="font-bold">{creatorProfile.handle}</p></div>
              <div className="rounded-md bg-white/5 p-4"><p className="text-muted">Niche</p><p className="font-bold">{creatorProfile.niche}</p></div>
              <div className="rounded-md bg-white/5 p-4"><p className="text-muted">Engagement</p><p className="font-bold">{creatorProfile.engagementRate}%</p></div>
            </div>
          </Panel>
          <CompetitorSearch initialCompetitors={growthReport.competitor_suggestions} />
        </ProGate>
      </div>
    </AppShell>
  );
}
