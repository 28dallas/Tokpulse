export type Priority = "high" | "medium" | "low";
export type Grade = "A+" | "A" | "B+" | "B" | "C+" | "C" | "D";

export type GrowthSuggestion = {
  title: string;
  description: string;
  priority: Priority;
  expected_impact: string;
};

export type CompetitorSuggestion = {
  handle: string;
  followers: string;
  engagement: string;
  reason: string;
  action: "collab" | "compare";
};

export type TrendOpportunity = {
  trend: string;
  growth_percent: number;
  urgency: "act now" | "this week" | "this month";
};

export type ScoreBreakdown = {
  hook_strength: number;
  posting_consistency: number;
  hashtag_strategy: number;
  bio_seo: number;
  collab_activity: number;
  engagement_quality: number;
};

export type AdsRecommendation = {
  should_boost: boolean;
  recommended_budget_usd_per_day: number;
  best_video_to_boost: string | null;
  expected_extra_views: string;
};

export type GrowthReport = {
  overall_score: number;
  grade: Grade;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  suggestions: GrowthSuggestion[];
  best_posting_times: string[];
  recommended_hashtags: string[];
  niche_keywords: string[];
  score_breakdown: ScoreBreakdown;
  competitor_suggestions: CompetitorSuggestion[];
  trend_opportunities: TrendOpportunity[];
  ads_recommendation: AdsRecommendation;
};

export type VideoAnalysis = {
  id: string;
  caption: string;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  posted_at: string;
  ai_score: number;
  grade: Grade;
};

export type WeeklyStat = {
  week: string;
  views: number;
  engagement: number;
  followers: number;
};
