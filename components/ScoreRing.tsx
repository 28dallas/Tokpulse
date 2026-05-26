import { Badge } from "@/components/ui";

export function ScoreRing({ score, grade }: { score: number; grade: string }) {
  const radius = 68;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative flex aspect-square w-44 items-center justify-center">
      <svg className="-rotate-90" width="176" height="176" viewBox="0 0 176 176" aria-label={`Profile score ${score}`}>
        <circle cx="88" cy="88" r={radius} stroke="rgba(255,255,255,.08)" strokeWidth="14" fill="none" />
        <circle
          cx="88"
          cy="88"
          r={radius}
          stroke="url(#scoreGradient)"
          strokeWidth="14"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000"
        />
        <defs>
          <linearGradient id="scoreGradient" x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#00e5a0" />
            <stop offset="0.55" stopColor="#6c63ff" />
            <stop offset="1" stopColor="#ff3d6b" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-5xl font-black">{score}</span>
        <Badge className="border-mint/30 bg-mint/10 text-mint">{grade}</Badge>
      </div>
    </div>
  );
}
