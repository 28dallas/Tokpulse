import { Check, CreditCard, Smartphone } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { ButtonLink, Panel } from "@/components/ui";

export default function PricingPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        <h1 className="font-display text-5xl font-black">Pricing</h1>
        <p className="mt-3 text-muted">Start free, upgrade when you want full AI strategy and competitor depth.</p>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <Panel>
            <h2 className="font-display text-3xl font-black">Free</h2>
            <p className="mt-2 text-4xl font-black">$0</p>
            <div className="mt-6 space-y-3 text-sm">
              {["Basic scan", "3 AI suggestions", "1 competitor", "Ads boost recommendation"].map((item) => (
                <p key={item} className="flex items-center gap-2"><Check size={16} className="text-mint" /> {item}</p>
              ))}
            </div>
            <ButtonLink href="/onboarding" className="mt-8 w-full">Analyze free</ButtonLink>
          </Panel>
          <Panel className="border-violet/35 shadow-glow">
            <p className="text-sm font-bold text-violet">Most useful</p>
            <h2 className="mt-2 font-display text-3xl font-black">Pro</h2>
            <p className="mt-2 text-4xl font-black">KES 1,200 <span className="text-base text-muted">or $9/mo</span></p>
            <div className="mt-6 space-y-3 text-sm">
              {["Full Claude growth reports", "Unlimited competitors", "Weekly reports", "AI chat advisor", "Content planner"].map((item) => (
                <p key={item} className="flex items-center gap-2"><Check size={16} className="text-mint" /> {item}</p>
              ))}
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <ButtonLink href="/api/payments/mpesa?plan=pro" className="bg-mint text-ink hover:bg-white">
                <Smartphone size={16} /> M-Pesa
              </ButtonLink>
              <ButtonLink href="/api/payments/stripe?plan=pro" variant="secondary">
                <CreditCard size={16} /> Stripe
              </ButtonLink>
            </div>
          </Panel>
        </div>
      </div>
    </AppShell>
  );
}
