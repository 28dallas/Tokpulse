import { AppShell } from "@/components/AppShell";
import { AdsBoostPanel } from "@/components/AdsBoostPanel";
import { CompetitorCard } from "@/components/CompetitorCard";
import { GrowthChart } from "@/components/GrowthChart";
import { PostAnalysis } from "@/components/PostAnalysis";
import { ProfileScoreBreakdown } from "@/components/ProfileScoreBreakdown";
import { ScoreRing } from "@/components/ScoreRing";
import { TrendAlert } from "@/components/TrendAlert";
import { Panel } from "@/components/ui";
import { compactNumber } from "@/lib/utils";
import { creatorProfile, growthReport, topPosts, weeklyStats } from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold text-mint">{creatorProfile.handle}</p>
            <h1 className="mt-2 font-display text-4xl font-black">Welcome back, {creatorProfile.name}</h1>
            <p className="mt-3 max-w-3xl text-muted">{growthReport.summary}</p>
          </div>
          <p className="rounded-md border border-line px-3 py-2 text-sm text-muted">Last scan: today</p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[280px_1fr_330px]">
          <Panel className="flex items-center justify-center">
            <ScoreRing score={growthReport.overall_score} grade={growthReport.grade} />
          </Panel>
          <Panel>
            <h2 className="font-display text-2xl font-black">Engagement growth</h2>
            <GrowthChart data={weeklyStats} />
          </Panel>
          <AdsBoostPanel recommendation={growthReport.ads_recommendation} />
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-4">
          {[
            ["Followers", compactNumber(creatorProfile.followers)],
            ["Engagement", `${creatorProfile.engagementRate}%`],
            ["Total views", compactNumber(creatorProfile.totalViews)],
            ["Profile visits", compactNumber(creatorProfile.profileVisits)]
          ].map(([label, value]) => (
            <Panel key={label}>
              <p className="text-sm text-muted">{label}</p>
              <p className="mt-2 font-display text-3xl font-black">{value}</p>
            </Panel>
          ))}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
          <Panel>
            <h2 className="font-display text-2xl font-black">AI growth suggestions</h2>
            <div className="mt-5 space-y-3">
              {growthReport.suggestions.map((suggestion) => (
                <article key={suggestion.title} className="rounded-lg border border-line bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-bold">{suggestion.title}</h3>
                    <span className="rounded-md bg-violet/15 px-2 py-1 text-xs font-bold text-violet">{suggestion.priority}</span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted">{suggestion.description}</p>
                  <p className="mt-3 text-sm font-bold text-mint">{suggestion.expected_impact}</p>
                </article>
              ))}
            </div>
          </Panel>
          <Panel>
            <h2 className="font-display text-2xl font-black">Score breakdown</h2>
            <div className="mt-5">
              <ProfileScoreBreakdown scores={growthReport.score_breakdown} />
            </div>
          </Panel>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <Panel>
            <h2 className="font-display text-2xl font-black">Competitor intel</h2>
            <div className="mt-5 grid gap-3">
              {growthReport.competitor_suggestions.map((competitor) => (
                <CompetitorCard key={competitor.handle} competitor={competitor} />
              ))}
            </div>
          </Panel>
          <Panel>
            <h2 className="font-display text-2xl font-black">Trend alerts</h2>
            <div className="mt-5 space-y-3">
              {growthReport.trend_opportunities.map((trend) => (
                <TrendAlert key={trend.trend} trend={trend} />
              ))}
            </div>
          </Panel>
        </div>

        <Panel className="mt-5">
          <h2 className="font-display text-2xl font-black">Top performing posts</h2>
          <div className="mt-5 grid gap-3">
            {topPosts.map((post) => (
              <PostAnalysis key={post.id} post={post} />
            ))}
          </div>
        </Panel>
      </div>
    </AppShell>
  );
}
