import { AppShell } from "@/components/AppShell";
import { SMMOrderForm } from "@/components/SMMOrderForm";
import { Panel } from "@/components/ui";

export default function BoostSMMPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        <h1 className="font-display text-4xl font-black">Boost Your Growth</h1>
        <p className="mt-3 text-muted">Order SMM packages and let us handle delivery through trusted partners.</p>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div>
            <SMMOrderForm />
          </div>
          <Panel>
            <h2 className="font-display text-2xl font-black">Why use our service?</h2>
            <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-muted">
              <li>Fast delivery with quality control</li>
              <li>Transparent pricing and invoice history</li>
              <li>Dedicated support for creators</li>
            </ul>
          </Panel>
        </div>
      </div>
    </AppShell>
  );
}
