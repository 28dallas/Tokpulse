import Stripe from "stripe";
import { NextResponse } from "next/server";

export async function GET() {
  if (!process.env.STRIPE_SECRET_KEY) {
    const response = NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/dashboard?stripe=mock`);
    response.cookies.set("tokpulse_plan", "pro", {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30
    });
    return response;
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    line_items: [
      {
        price_data: {
          currency: "usd",
          unit_amount: 900,
          recurring: { interval: "month" },
          product_data: { name: "Tokpulse Pro" }
        },
        quantity: 1
      }
    ],
    success_url: `${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/dashboard?upgraded=true`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/pricing?canceled=true`
  });

  return NextResponse.redirect(session.url ?? "/pricing");
}
