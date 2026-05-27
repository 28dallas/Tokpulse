import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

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

  const supabase = createSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });
  }

  const insertBody: any = {
    user_id: null,
    exo_service_id: body.service,
    target_link: body.link,
    category: body.category,
    quantity,
    exo_total_amount: exoTotal,
    amount_charged: amountCharged,
    status: "pending"
  };

  const { data, error } = await supabase.from("smm_orders").insert(insertBody).select().limit(1).single();
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ order: data, amount_charged: amountCharged });
}
