import { AppShell } from "@/components/AppShell";
import { ContentPlanner } from "@/components/ContentPlanner";
import { ProGate } from "@/components/ProGate";
import { Panel } from "@/components/ui";
import { growthReport } from "@/lib/mock-data";

export default function ContentPlannerPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <ProGate title="Unlock the content planner">
          <h1 className="font-display text-4xl font-black">Content planner</h1>
          <p className="mt-3 text-muted">A week of AI-ranked ideas using your niche, engagement windows, and trend alerts.</p>
          <div className="mt-8">
            <ContentPlanner />
          </div>
          <Panel className="mt-5">
            <h2 className="font-display text-2xl font-black">Best posting windows</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {growthReport.best_posting_times.map((time) => (
                <span key={time} className="rounded-md border border-mint/30 bg-mint/10 px-3 py-2 text-sm font-bold text-mint">
                  {time}
                </span>
              ))}
            </div>
          </Panel>
        </ProGate>
      </div>
    </AppShell>
  );
}
