import type { ScoreBreakdown } from "@/lib/types";

const labels: Record<keyof ScoreBreakdown, string> = {
  hook_strength: "Hook strength",
  posting_consistency: "Posting consistency",
  hashtag_strategy: "Hashtag strategy",
  bio_seo: "Bio SEO",
  collab_activity: "Collab activity",
  engagement_quality: "Engagement quality"
};

export function ProfileScoreBreakdown({ scores }: { scores: ScoreBreakdown }) {
  return (
    <div className="space-y-4">
      {Object.entries(scores).map(([key, value]) => (
        <div key={key}>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-muted">{labels[key as keyof ScoreBreakdown]}</span>
            <span className="font-bold text-white">{value}</span>
          </div>
          <div className="h-2 rounded-full bg-white/8">
            <div
              className="h-2 rounded-full bg-gradient-to-r from-mint via-violet to-pink"
              style={{ width: `${value}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
