"use client";

import { useState } from "react";
import { CreditCard, Smartphone } from "lucide-react";
import { Button } from "@/components/ui";

export function PricingCheckout() {
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function startMpesaCheckout() {
    setIsLoading(true);
    setStatus("Sending STK push...");
    const response = await fetch("/api/payments/mpesa", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, amount: 1200 })
    });
    const data = await response.json();
    setIsLoading(false);

    if (!response.ok) {
      setStatus(data.error ?? "M-Pesa checkout failed.");
      return;
    }

    setStatus(data.message ?? "STK push sent. Complete payment on your phone.");
    if (data.status === "mock") {
      window.location.href = "/dashboard?upgraded=mock";
    }
  }

  async function startStripeCheckout() {
    setStatus("Opening Stripe checkout...");
    window.location.href = "/api/payments/stripe?plan=pro";
  }

  return (
    <div className="mt-8 space-y-3">
      <input
        value={phone}
        onChange={(event) => setPhone(event.target.value)}
        className="focus-ring h-12 w-full rounded-md border border-line bg-ink px-4 text-sm"
        placeholder="07XXXXXXXX"
        aria-label="M-Pesa phone number"
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <Button onClick={startMpesaCheckout} disabled={isLoading} className="bg-mint text-ink hover:bg-white">
          <Smartphone size={16} /> M-Pesa
        </Button>
        <Button onClick={startStripeCheckout} variant="secondary">
          <CreditCard size={16} /> Stripe
        </Button>
      </div>
      {status ? <p className="text-sm font-bold text-muted">{status}</p> : null}
    </div>
  );
}
