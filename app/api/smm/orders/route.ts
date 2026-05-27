import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type Body = {
  category: string;
  service: string;
  quantity?: number;
  link: string;
};

const SERVICE_BASE: Record<string, number> = {
  v1000: 250,
  f500: 650,
  l1000: 200
};

export async function POST(request: Request) {
  const body = (await request.json()) as Body;
  const quantity = body.quantity ?? 1;

  // Resolve exo price (simulated if no EXO API configured)
  let exoUnitPrice = SERVICE_BASE[body.service] ?? 0;

  if (process.env.EXO_API_URL && process.env.EXO_API_KEY) {
    try {
      const r = await fetch(`${process.env.EXO_API_URL}/price/${body.service}`, {
        headers: { Authorization: `Bearer ${process.env.EXO_API_KEY}` }
      });
      if (r.ok) {
        const j = await r.json();
        if (j?.unit_price) exoUnitPrice = Number(j.unit_price);
      }
    } catch (err) {
      // fallback to simulated mapping
    }
  }

  const exoTotal = exoUnitPrice * quantity;
  // Ensure a KES 200 profit margin per order
  const amountCharged = exoTotal + 200;

  const supabaseAdmin = createSupabaseAdminClient();
  if (!supabaseAdmin) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });
  }

  // Try to resolve the current user from cookies/session
  let userId: string | null = null;
  try {
    const serverSupabase = createSupabaseServerClient();
    if (serverSupabase) {
      const userRes = await serverSupabase.auth.getUser();
      if (userRes?.data?.user?.id) userId = userRes.data.user.id;
    }
  } catch (err) {
    // ignore — we'll allow anonymous ordering if not authenticated
  }

  const insertBody: any = {
    user_id: userId,
    exo_service_id: body.service,
    target_link: body.link,
    category: body.category,
    quantity,
    exo_total_amount: exoTotal,
    amount_charged: amountCharged,
    status: "pending"
  };

  const { data, error } = await supabaseAdmin.from("smm_orders").insert(insertBody).select().limit(1).single();
  if (error || !data) {
    return NextResponse.json({ error: error?.message || "Insert failed" }, { status: 500 });
  }

  // If Exo credentials are present, attempt to create a downstream order immediately
  if (process.env.EXO_API_URL && process.env.EXO_API_KEY) {
    try {
      const exoResp = await fetch(`${process.env.EXO_API_URL}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.EXO_API_KEY}` },
        body: JSON.stringify({ service_id: body.service, quantity, target: body.link })
      });
      const exoJson = await exoResp.json();
      if (exoResp.ok && exoJson?.order_id) {
        await supabaseAdmin.from("smm_orders").update({ exo_order_id: exoJson.order_id, status: exoJson.status ?? "in_progress" }).eq("id", data.id);
        data.exo_order_id = exoJson.order_id;
        data.status = exoJson.status ?? "in_progress";
      }
    } catch (err) {
      // log and continue — order remains pending
    }
  }

  return NextResponse.json({ order: data, amount_charged: amountCharged });
}
