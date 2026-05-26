import { Flame } from "lucide-react";
import { Badge } from "@/components/ui";
import type { TrendOpportunity } from "@/lib/types";

export function TrendAlert({ trend }: { trend: TrendOpportunity }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border border-line bg-white/[0.03] p-4">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-pink/15 text-pink">
          <Flame size={18} />
        </span>
        <div>
          <p className="font-bold">{trend.trend}</p>
          <p className="text-sm text-muted">Projected lift +{trend.growth_percent}%</p>
        </div>
      </div>
      <Badge className="border-pink/30 text-pink">{trend.urgency}</Badge>
    </div>
  );
}
