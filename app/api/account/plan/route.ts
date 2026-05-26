import { NextResponse } from "next/server";
import { getCurrentPlan } from "@/lib/plan";

export async function GET() {
  return NextResponse.json({ plan: getCurrentPlan() });
}

export async function POST(request: Request) {
  const { plan } = (await request.json()) as { plan?: string };
  const normalizedPlan = plan === "pro" ? "pro" : "free";
  const response = NextResponse.json({ plan: normalizedPlan });
  response.cookies.set("tokpulse_plan", normalizedPlan, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30
  });
  return response;
}
