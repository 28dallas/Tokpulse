import { Lock } from "lucide-react";
import { ButtonLink, Panel } from "@/components/ui";
import { isProPlan } from "@/lib/plan";

export function ProGate({ children, title }: { children: React.ReactNode; title: string }) {
  if (isProPlan()) {
    return <>{children}</>;
  }

  return (
    <Panel className="mx-auto max-w-2xl text-center">
      <Lock className="mx-auto text-pink" size={28} />
      <p className="mt-4 text-sm font-bold text-pink">Pro feature</p>
      <h1 className="mt-2 font-display text-4xl font-black">{title}</h1>
      <p className="mt-4 text-muted">Upgrade to unlock unlimited competitor analysis, Tokpulse AI chat, weekly reports, and the content planner.</p>
      <ButtonLink href="/pricing" className="mt-7 bg-mint text-ink hover:bg-white">
        Upgrade to Pro
      </ButtonLink>
    </Panel>
  );
}
