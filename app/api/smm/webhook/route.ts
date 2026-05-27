import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  const body = await request.json();
  const { exo_order_id, status } = body;
  if (!exo_order_id) return NextResponse.json({ error: "missing order id" }, { status: 400 });

  const admin = createSupabaseAdminClient();
  if (!admin) return NextResponse.json({ error: "not configured" }, { status: 500 });

  const { data, error } = await admin.from("smm_orders").update({ status }).eq("exo_order_id", exo_order_id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // Supabase returns updated row(s). Some Supabase typings infer `never` for `data`.
  // We only need to return a best-effort count for the UI.
  const updatedCount = (() => {
    if (Array.isArray(data)) return data.length;
    return 1;
  })();

  return NextResponse.json({ ok: true, updated: updatedCount });
}
