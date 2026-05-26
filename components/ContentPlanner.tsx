import { Badge } from "@/components/ui";
import { plannerIdeas } from "@/lib/mock-data";

export function ContentPlanner() {
  return (
    <div className="grid gap-3 md:grid-cols-7">
      {plannerIdeas.map((item) => (
        <article key={item.day} className="min-h-44 rounded-lg border border-line bg-white/[0.03] p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-black">{item.day}</h3>
            <Badge className={item.priority === "high" ? "border-mint/30 text-mint" : "text-muted"}>{item.time}</Badge>
          </div>
          <p className="mt-6 text-sm leading-6 text-white">{item.idea}</p>
        </article>
      ))}
    </div>
  );
}
