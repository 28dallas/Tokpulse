import { AppShell } from "@/components/AppShell";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { SMMOrderForm } from "@/components/SMMOrderForm";
import { Panel } from "@/components/ui";

export default async function BoostSMMPage() {
  const supabase = createSupabaseServerClient();
  let recentOrders: any[] = [];

  if (supabase) {
    const userRes = await supabase.auth.getUser();
    const userId = userRes?.data?.user?.id;
    if (userId) {
      const { data } = await supabase
        .from("smm_orders")
        .select("id,exo_order_id,target_link,category,quantity,amount_charged,status,created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(3);
      recentOrders = data ?? [];
    }
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-4xl font-black">Boost Your Growth</h1>
            <p className="mt-3 text-muted">Order SMM packages and track your orders in one dashboard.</p>
          </div>
          <a href="/smm/orders" className="rounded-full border border-mint/30 bg-mint/10 px-4 py-2 text-sm font-bold text-mint transition hover:bg-mint/20">
            Track your orders
          </a>
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
          <div>
            <SMMOrderForm />
          </div>
          <div className="space-y-6">
            <Panel>
              <h2 className="font-display text-2xl font-black">Why choose Tokpulse SMM?</h2>
              <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-muted">
                <li>Fast delivery with quality control</li>
                <li>Transparent pricing and invoice history</li>
                <li>Dedicated support for creators</li>
                <li>Live order tracking for every purchase</li>
              </ul>
            </Panel>

            <Panel>
              <h2 className="font-display text-2xl font-black">Recent orders</h2>
              {recentOrders.length ? (
                <div className="mt-4 space-y-3">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="rounded-xl border border-line bg-ink/30 p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm text-muted">Order #{order.id}</p>
                          <p className="font-bold">{order.category.toUpperCase()}</p>
                          <p className="text-sm text-muted">{order.target_link}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">KES {order.amount_charged}</p>
                          <p className="text-sm text-muted">{new Date(order.created_at).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white">
                        <span className={`rounded-full px-2 py-1 ${order.status === "completed" ? "bg-emerald/20 text-emerald" : order.status === "in_progress" ? "bg-sky/20 text-sky" : "bg-amber/20 text-amber"}`}>
                          {order.status.replaceAll("_", " ")}
                        </span>
                        {order.exo_order_id ? <span className="rounded-full bg-white/5 px-2 py-1">EXO #{order.exo_order_id}</span> : null}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm text-muted">No recent orders yet — place your first order and track it here.</p>
              )}
            </Panel>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
