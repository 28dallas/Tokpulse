import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { Panel } from "@/components/ui";

export default async function OrdersPage() {
  const supabase = createSupabaseServerClient();
  if (!supabase) return (
    <div className="p-8">Supabase not configured</div>
  );

  const userRes = await supabase.auth.getUser();
  const userId = userRes?.data?.user?.id;
  if (!userId) return (
    <div className="p-8">Please sign in to view your orders.</div>
  );

  const { data: orders } = await supabase
    .from("smm_orders")
    .select("id,exo_order_id,target_link,category,quantity,amount_charged,status,created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-4xl font-black">Track Your Orders</h1>
          <p className="mt-2 text-muted">Review every SMM order and see live order status updates.</p>
        </div>
        <Link href="/boost/smm" className="rounded-full border border-mint/30 bg-mint/10 px-4 py-2 text-sm font-bold text-mint transition hover:bg-mint/20">
          Place a new order
        </Link>
      </div>

      <div className="grid gap-4">
        {Array.isArray(orders) && orders.length ? (
          orders.map((order: any) => (
            <Panel key={order.id}>
              <div className="grid gap-4 md:grid-cols-[1fr_auto]">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.18em] text-muted">Order #{order.id}</span>
                    {order.exo_order_id ? <span className="rounded-full bg-sky/10 px-3 py-1 text-xs font-semibold text-sky">EXO #{order.exo_order_id}</span> : null}
                    <span className="rounded-full bg-rose/10 px-3 py-1 text-xs font-semibold text-rose">{order.category.toUpperCase()}</span>
                  </div>

                  <div>
                    <p className="font-bold text-lg">{order.target_link}</p>
                    <p className="text-sm text-muted">Quantity: {order.quantity} · Charged: KES {order.amount_charged}</p>
                  </div>
                </div>

                <div className="space-y-2 text-right">
                  <p className="text-sm text-muted">Placed {new Date(order.created_at).toLocaleDateString()}</p>
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${order.status === "completed" ? "bg-emerald/10 text-emerald" : order.status === "in_progress" ? "bg-sky/10 text-sky" : "bg-amber/10 text-amber"}`}>
                    {order.status.replaceAll("_", " ")}
                  </span>
                </div>
              </div>
            </Panel>
          ))
        ) : (
          <Panel>
            <div className="space-y-3">
              <p className="text-lg font-bold">No orders yet</p>
              <p className="text-sm text-muted">Start your first SMM order to see it here.</p>
              <Link href="/boost/smm" className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-mint transition hover:bg-white/10">
                Place an order
              </Link>
            </div>
          </Panel>
        )}
      </div>
    </div>
  );
}
