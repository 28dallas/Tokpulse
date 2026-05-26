import { NextResponse } from "next/server";

function normalizePhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("254")) return digits;
  if (digits.startsWith("0")) return `254${digits.slice(1)}`;
  if (digits.length === 9) return `254${digits}`;
  return digits;
}

function mpesaTimestamp() {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
}

async function getAccessToken() {
  const key = process.env.MPESA_CONSUMER_KEY;
  const secret = process.env.MPESA_CONSUMER_SECRET;
  if (!key || !secret) throw new Error("Missing M-Pesa consumer credentials");

  const auth = Buffer.from(`${key}:${secret}`).toString("base64");
  const response = await fetch("https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials", {
    headers: { Authorization: `Basic ${auth}` }
  });

  if (!response.ok) {
    throw new Error(`M-Pesa token failed: ${response.status}`);
  }

  const data = (await response.json()) as { access_token: string };
  return data.access_token;
}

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
  const body = (await request.json()) as { phone?: string; amount?: number };
  const phone = normalizePhone(body.phone ?? "");
  const amount = body.amount ?? 1200;

  if (!phone || phone.length < 12) {
    return NextResponse.json({ error: "Enter a valid Kenyan phone number." }, { status: 400 });
  }

  if (!process.env.MPESA_CONSUMER_KEY || !process.env.MPESA_CONSUMER_SECRET || !process.env.MPESA_SHORTCODE || !process.env.MPESA_PASSKEY) {
    const response = NextResponse.json({
      status: "mock",
      checkout_request_id: `mock-${Date.now()}`,
      phone,
      amount_kes: amount,
      message: "Mock STK push accepted. Configure Daraja credentials for live sandbox checkout."
    });
    response.cookies.set("tokpulse_plan", "pro", {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30
    });
    return response;
  }

  try {
    const token = await getAccessToken();
    const shortcode = process.env.MPESA_SHORTCODE;
    const timestamp = mpesaTimestamp();
    const password = Buffer.from(`${shortcode}${process.env.MPESA_PASSKEY}${timestamp}`).toString("base64");
    const callbackUrl = process.env.MPESA_CALLBACK_URL ?? `${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/api/webhooks/mpesa`;

    const stkResponse = await fetch("https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        BusinessShortCode: shortcode,
        Password: password,
        Timestamp: timestamp,
        TransactionType: "CustomerPayBillOnline",
        Amount: amount,
        PartyA: phone,
        PartyB: shortcode,
        PhoneNumber: phone,
        CallBackURL: callbackUrl,
        AccountReference: "Tokpulse Pro",
        TransactionDesc: "Tokpulse Pro monthly subscription"
      })
    });

    const data = await stkResponse.json();
    if (!stkResponse.ok) {
      return NextResponse.json({ status: "failed", provider: "mpesa", data }, { status: stkResponse.status });
    }

    return NextResponse.json({ status: "sent", provider: "mpesa", data });
  } catch (error) {
    return NextResponse.json(
      { status: "failed", error: error instanceof Error ? error.message : "M-Pesa STK push failed" },
      { status: 500 }
    );
  }
}
