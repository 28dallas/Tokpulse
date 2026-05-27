export type ExoServiceKind =
  | "followers"
  | "likes"
  | "views"
  | "saves"
  | "shares"
  | "comments"
  | "live_likes"
  | "live_views";

export type ExoBoosterService = {
  id: number;
  kind: ExoServiceKind;
  name: string;
  ratePer1000Usd: number;
  min: number;
  max: number;
  averageTime: string;
  inputType: "quantity" | "comments";
};

export const exoBoosterTikTokServices: ExoBoosterService[] = [
  {
    id: 3036,
    kind: "followers",
    name: "TikTok Followers (Average Quality)",
    ratePer1000Usd: 2.8,
    min: 10,
    max: 20000,
    averageTime: "2 hours 29 minutes",
    inputType: "quantity"
  },
  {
    id: 3037,
    kind: "followers",
    name: "TikTok Followers (High Quality)",
    ratePer1000Usd: 5,
    min: 10,
    max: 20000,
    averageTime: "13 hours 48 minutes",
    inputType: "quantity"
  },
  {
    id: 3048,
    kind: "likes",
    name: "TikTok Likes (Average Quality)",
    ratePer1000Usd: 0.123,
    min: 10,
    max: 5000000,
    averageTime: "5 minutes",
    inputType: "quantity"
  },
  {
    id: 3049,
    kind: "likes",
    name: "TikTok Likes (High Quality)",
    ratePer1000Usd: 0.24,
    min: 10,
    max: 5000000,
    averageTime: "10 minutes",
    inputType: "quantity"
  },
  {
    id: 3047,
    kind: "views",
    name: "TikTok Views (Average Quality)",
    ratePer1000Usd: 0.01,
    min: 100,
    max: 2147483647,
    averageTime: "5 minutes",
    inputType: "quantity"
  },
  {
    id: 3043,
    kind: "views",
    name: "TikTok Views (High Quality)",
    ratePer1000Usd: 0.017,
    min: 100,
    max: 2147483647,
    averageTime: "7 minutes",
    inputType: "quantity"
  },
  {
    id: 3051,
    kind: "saves",
    name: "TikTok Video Saves",
    ratePer1000Usd: 0.01,
    min: 10,
    max: 2147483647,
    averageTime: "2 minutes",
    inputType: "quantity"
  },
  {
    id: 3054,
    kind: "shares",
    name: "TikTok Video Shares",
    ratePer1000Usd: 0.04,
    min: 10,
    max: 2147483647,
    averageTime: "2 hours 3 minutes",
    inputType: "quantity"
  },
  {
    id: 3154,
    kind: "comments",
    name: "TikTok Comments (Average Quality)",
    ratePer1000Usd: 1.3,
    min: 1,
    max: 5000,
    averageTime: "5 minutes",
    inputType: "comments"
  },
  {
    id: 3101,
    kind: "comments",
    name: "TikTok Comments (High Quality)",
    ratePer1000Usd: 3,
    min: 1,
    max: 5000,
    averageTime: "8 minutes",
    inputType: "comments"
  },
  {
    id: 3102,
    kind: "live_likes",
    name: "TikTok Live Likes (High Quality)",
    ratePer1000Usd: 0.02,
    min: 10,
    max: 2147483647,
    averageTime: "2 minutes",
    inputType: "quantity"
  },
  {
    id: 3103,
    kind: "live_views",
    name: "TikTok Livestream Viewers (30 Mins WatchTime)",
    ratePer1000Usd: 1.79,
    min: 10,
    max: 100000,
    averageTime: "33 minutes",
    inputType: "quantity"
  },
  {
    id: 3104,
    kind: "live_views",
    name: "TikTok Livestream Viewers (60 Mins WatchTime)",
    ratePer1000Usd: 3.6,
    min: 10,
    max: 100000,
    averageTime: "1 hour 3 minutes",
    inputType: "quantity"
  },
  {
    id: 3105,
    kind: "live_views",
    name: "TikTok Livestream Viewers (120 Mins WatchTime)",
    ratePer1000Usd: 7.2,
    min: 10,
    max: 100000,
    averageTime: "2 hours 4 minutes",
    inputType: "quantity"
  }
];

export function countCommentLines(comments: string) {
  return comments
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean).length;
}

export function calculateExoBoosterPrice({
  serviceId,
  quantity,
  comments = "",
  discountPercent = 0
}: {
  serviceId: number;
  quantity?: number;
  comments?: string;
  discountPercent?: number;
}) {
  const service = exoBoosterTikTokServices.find((item) => item.id === serviceId);
  if (!service) {
    throw new Error("Unknown ExoBooster service");
  }

  const units = service.inputType === "comments" ? countCommentLines(comments) : Number(quantity ?? 0);

  // ExoBooster follower SHS mapping requested:
  // 1 follower = 0.56 shs, so totalShs = units * 0.56
  // (No discount currently applied.)
  const discountMultiplier = (100 - Math.min(Math.max(discountPercent, 0), 100)) / 100;

  const isFollowers = service.kind === "followers";
  const subtotalUsd = isFollowers ? units * 0.56 : (units / 1000) * service.ratePer1000Usd;
  const totalUsd = subtotalUsd * discountMultiplier;

  return {
    service,
    units,
    subtotalUsd,
    totalUsd,
    valid: units >= service.min && units <= service.max
  };
}

export function formatUsd(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: value < 1 ? 4 : 2,
    maximumFractionDigits: value < 1 ? 4 : 2
  }).format(value);
}
