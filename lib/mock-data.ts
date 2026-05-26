import type { GrowthReport, VideoAnalysis, WeeklyStat } from "@/lib/types";

export const creatorProfile = {
  name: "Amina Creates",
  handle: "@aminacreates",
  niche: "Beauty tutorials",
  region: "Kenya",
  avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  followers: 84200,
  following: 611,
  totalLikes: 1300000,
  videoCount: 248,
  engagementRate: 7.8,
  totalViews: 4820000,
  profileVisits: 18400,
  postsPerWeek: 6
};

export const growthReport: GrowthReport = {
  overall_score: 86,
  grade: "A",
  summary:
    "Your beauty account has a clear tutorial identity and strong save-worthy content. The next growth lever is sharper first-three-second hooks and more creator collaborations around Kenyan beauty routines.",
  strengths: [
    "High engagement on practical before-and-after tutorials.",
    "Consistent niche positioning across captions and hashtags.",
    "Strong local audience fit for Nairobi and East Africa beauty searches."
  ],
  weaknesses: [
    "Hooks often reveal the payoff too late.",
    "Hashtag sets repeat without testing trend-specific keywords.",
    "Collaboration activity is low compared with accounts at similar scale."
  ],
  suggestions: [
    {
      title: "Open every tutorial with the final look",
      description:
        "Show the finished result in the first second, then cut to the product stack and routine. Use captions like 'I fixed my oily T-zone with this 3-step base.'",
      priority: "high",
      expected_impact: "+18-25% average watch time"
    },
    {
      title: "Launch a weekly Nairobi beauty test",
      description:
        "Compare one affordable local product against a premium product every Thursday and ask viewers to vote for next week's test.",
      priority: "high",
      expected_impact: "+12% comments and stronger repeat viewing"
    },
    {
      title: "Rotate hashtag clusters by intent",
      description:
        "Create separate clusters for tutorials, product reviews, and local shopping. Keep only 2 brand hashtags per post.",
      priority: "medium",
      expected_impact: "Better search discovery within 2-3 weeks"
    }
  ],
  best_posting_times: ["7PM-9PM EAT weekdays", "11AM-1PM EAT Saturday", "8PM EAT Sunday"],
  recommended_hashtags: ["#KenyanBeauty", "#MakeupTok", "#NairobiCreator", "#BeautyRoutine", "#GlowUpTips"],
  niche_keywords: ["oily skin", "affordable makeup", "Nairobi beauty", "beginner routine", "product test"],
  score_breakdown: {
    hook_strength: 78,
    posting_consistency: 92,
    hashtag_strategy: 74,
    bio_seo: 84,
    collab_activity: 61,
    engagement_quality: 88
  },
  competitor_suggestions: [
    {
      handle: "@glambykendi",
      followers: "112K",
      engagement: "8.4%",
      reason: "Similar Kenyan beauty audience with stronger collab cadence.",
      action: "compare"
    },
    {
      handle: "@skinwithnala",
      followers: "68K",
      engagement: "9.1%",
      reason: "Skincare-heavy audience would pair well with your makeup tutorials.",
      action: "collab"
    },
    {
      handle: "@nairobimua",
      followers: "141K",
      engagement: "6.9%",
      reason: "Good benchmark for premium product reviews and ad-friendly posts.",
      action: "compare"
    }
  ],
  trend_opportunities: [
    { trend: "GRWM salary week", growth_percent: 34, urgency: "act now" },
    { trend: "One product full face", growth_percent: 28, urgency: "this week" },
    { trend: "Affordable dupe reveal", growth_percent: 22, urgency: "this week" },
    { trend: "Creator voiceover receipts", growth_percent: 17, urgency: "this month" },
    { trend: "Transition brush snap", growth_percent: 15, urgency: "this month" }
  ],
  ads_recommendation: {
    should_boost: true,
    recommended_budget_usd_per_day: 7,
    best_video_to_boost: "735910248101",
    expected_extra_views: "18K-26K qualified views in 5 days"
  }
};

export const weeklyStats: WeeklyStat[] = [
  { week: "Apr 1", views: 310000, engagement: 6.2, followers: 73200 },
  { week: "Apr 8", views: 355000, engagement: 6.9, followers: 75100 },
  { week: "Apr 15", views: 389000, engagement: 7.1, followers: 76800 },
  { week: "Apr 22", views: 420000, engagement: 7.3, followers: 79100 },
  { week: "Apr 29", views: 510000, engagement: 8.0, followers: 80600 },
  { week: "May 6", views: 482000, engagement: 7.8, followers: 82100 },
  { week: "May 13", views: 544000, engagement: 8.4, followers: 83500 },
  { week: "May 20", views: 590000, engagement: 8.7, followers: 84200 }
];

export const topPosts: VideoAnalysis[] = [
  {
    id: "735910248101",
    caption: "I tested a KES 400 primer against my luxury base.",
    views: 842000,
    likes: 72100,
    comments: 2840,
    shares: 6500,
    posted_at: "2026-05-21",
    ai_score: 94,
    grade: "A+"
  },
  {
    id: "735812410044",
    caption: "Three mistakes making your foundation separate by lunch.",
    views: 514000,
    likes: 39800,
    comments: 1710,
    shares: 4200,
    posted_at: "2026-05-17",
    ai_score: 89,
    grade: "A"
  },
  {
    id: "735710009881",
    caption: "GRWM for a Nairobi rooftop dinner using local finds.",
    views: 338000,
    likes: 24700,
    comments: 920,
    shares: 2100,
    posted_at: "2026-05-12",
    ai_score: 83,
    grade: "B+"
  }
];

export const plannerIdeas = [
  { day: "Mon", time: "8:00 PM", idea: "Hook teardown: why this foundation tip works", priority: "high" },
  { day: "Tue", time: "7:30 PM", idea: "Dupe test under KES 800", priority: "high" },
  { day: "Wed", time: "12:00 PM", idea: "Comment reply mini tutorial", priority: "medium" },
  { day: "Thu", time: "8:30 PM", idea: "Nairobi beauty test episode 1", priority: "high" },
  { day: "Fri", time: "6:00 PM", idea: "Creator collab stitch prompt", priority: "medium" },
  { day: "Sat", time: "11:30 AM", idea: "One product full face challenge", priority: "high" },
  { day: "Sun", time: "8:00 PM", idea: "Weekly product ranking recap", priority: "medium" }
];
