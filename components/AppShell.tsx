import Link from "next/link";
import { BarChart3, CalendarDays, CreditCard, GitCompare, Home, MessageSquare, Rocket, Megaphone } from "lucide-react";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/ai-advisor", label: "AI", icon: MessageSquare },
  { href: "/competitor-intel", label: "Intel", icon: GitCompare },
  { href: "/content-planner", label: "Planner", icon: CalendarDays },
  { href: "/boost", label: "Boost", icon: Rocket },
  { href: "/boost/smm", label: "SMM", icon: Megaphone },
  { href: "/smm/orders", label: "Orders", icon: BarChart3 },
  { href: "/pricing", label: "Pricing", icon: CreditCard }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-ink bg-radial-violet">
      <aside className="fixed left-0 top-0 z-20 hidden h-screen w-64 border-r border-line bg-surface/80 p-5 backdrop-blur xl:block">
        <Link href="/" className="font-display text-2xl font-black">
          Tokpulse
        </Link>
        <nav className="mt-10 space-y-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-md px-3 py-3 text-sm font-bold text-muted transition hover:bg-white/5 hover:text-white"
            >
              <item.icon size={18} />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-5 left-5 right-5 rounded-lg border border-mint/25 bg-mint/10 p-4">
          <BarChart3 className="text-mint" size={20} />
          <p className="mt-3 text-sm font-bold">Weekly report ready</p>
          <p className="mt-1 text-xs text-muted">3 new growth moves found.</p>
        </div>
      </aside>
      <main className="pb-24 xl:ml-64 xl:pb-0">{children}</main>
      <nav className="fixed bottom-0 left-0 right-0 z-30 grid grid-cols-6 border-t border-line bg-surface/95 p-2 backdrop-blur xl:hidden">
        {nav.map((item) => (
          <Link key={item.href} href={item.href} className="flex flex-col items-center gap-1 rounded-md py-2 text-[11px] text-muted">
            <item.icon size={18} />
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
