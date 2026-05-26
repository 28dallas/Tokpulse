import { ArrowUpRight, GitCompare } from "lucide-react";
import { Badge, ButtonLink } from "@/components/ui";
import type { CompetitorSuggestion } from "@/lib/types";

export function CompetitorCard({ competitor }: { competitor: CompetitorSuggestion }) {
  return (
    <article className="rounded-lg border border-line bg-white/[0.03] p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-bold">{competitor.handle}</h3>
          <p className="mt-1 text-sm text-muted">{competitor.reason}</p>
        </div>
        <Badge className={competitor.action === "collab" ? "border-mint/30 text-mint" : "border-violet/40 text-violet"}>
          {competitor.action}
        </Badge>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
        <div className="rounded-md bg-white/5 p-3">
          <p className="text-muted">Followers</p>
          <p className="font-bold">{competitor.followers}</p>
        </div>
        <div className="rounded-md bg-white/5 p-3">
          <p className="text-muted">Engagement</p>
          <p className="font-bold">{competitor.engagement}</p>
        </div>
      </div>
      <ButtonLink href="/competitor-intel" variant="ghost" className="mt-4 w-full">
        <GitCompare size={16} /> Analyze gap <ArrowUpRight size={16} />
      </ButtonLink>
    </article>
  );
}
