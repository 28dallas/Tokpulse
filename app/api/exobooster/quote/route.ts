import { NextResponse } from "next/server";
import { calculateExoBoosterPrice } from "@/lib/exobooster-pricing";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    serviceId?: number;
    quantity?: number;
    comments?: string;
    discountPercent?: number;
  };

  if (!body.serviceId) {
    return NextResponse.json({ error: "serviceId is required" }, { status: 400 });
  }

  try {
    const quote = calculateExoBoosterPrice({
      serviceId: body.serviceId,
      quantity: body.quantity,
      comments: body.comments,
      discountPercent: body.discountPercent
    });

    return NextResponse.json(quote);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not calculate quote" },
      { status: 400 }
    );
  }
}
