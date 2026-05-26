import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const plan = url.searchParams.get("plan") ?? "pro";

  return NextResponse.json({
    plan,
    provider: "mpesa",
    status: "pending",
    message: "Daraja STK push scaffold is ready. Add credentials and phone collection to initiate checkout.",
    amount_kes: 1200
  });
}

export async function POST(request: Request) {
  const body = await request.json();

  if (!process.env.MPESA_CONSUMER_KEY || !process.env.MPESA_CONSUMER_SECRET) {
    return NextResponse.json({
      status: "mock",
      checkout_request_id: `mock-${Date.now()}`,
      phone: body.phone,
      amount_kes: 1200
    });
  }

  return NextResponse.json({
    status: "queued",
    message: "Wire Daraja access token and STK push endpoint here."
  });
}
