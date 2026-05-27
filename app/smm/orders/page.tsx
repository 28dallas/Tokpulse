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

  const { data: orders } = await supabase.from("smm_orders").select().eq("user_id", userId).order("created_at", { ascending: false });

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
      <h1 className="font-display text-4xl font-black">Your SMM Orders</h1>
      <div className="mt-6 space-y-3">
        {Array.isArray(orders) && orders.length ? (
          orders.map((order: any) => (
            <Panel key={order.id}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold">{order.category} — {order.exo_service_id}</p>
                  <p className="text-sm text-muted">{order.target_link}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold">KES {order.amount_charged}</p>
                  <p className="text-sm text-muted">{order.status}</p>
                </div>
              </div>
            </Panel>
          ))
        ) : (
          <Panel>No orders yet.</Panel>
        )}
      </div>
    </div>
  );
}
