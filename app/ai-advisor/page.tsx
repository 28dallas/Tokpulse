import { AppShell } from "@/components/AppShell";
import { AIAdvisor } from "@/components/AIAdvisor";
import { ProGate } from "@/components/ProGate";
import { Panel } from "@/components/ui";

export default function AIAdvisorPage() {
  return (
    <AppShell>
      <div className="mx-auto px-5 py-8 sm:px-8">
        <ProGate title="Unlock Tokpulse AI Advisor">
          <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[1fr_360px]">
            <AIAdvisor />
            <Panel>
              <p className="text-sm font-bold text-pink">Pro feature</p>
              <h1 className="mt-2 font-display text-3xl font-black">Profile context included</h1>
              <p className="mt-4 text-sm leading-6 text-muted">
                The advisor route injects your latest scan, score breakdown, top videos, and niche context before calling Claude.
              </p>
              <div className="mt-6 space-y-2 text-sm">
                {["Should I post today?", "Rate this caption", "Which trend fits my niche?", "Should I boost this post?"].map((prompt) => (
                  <div key={prompt} className="rounded-md border border-line bg-white/5 p-3">
                    {prompt}
                  </div>
                ))}
              </div>
            </Panel>
          </div>
        </ProGate>
      </div>
    </AppShell>
  );
}
