"use client";

import { useState } from "react";
import { Button } from "@/components/ui";

const SERVICES = {
  views: {
    label: "TikTok Views",
    description: "Fast delivery views for profile or video growth.",
    packages: [
      { id: "v1000", label: "1,000 High-Retention Views", base: 250, units: 1000, unitLabel: "views" },
      { id: "v2500", label: "2,500 High-Retention Views", base: 580, units: 2500, unitLabel: "views" }
    ]
  },
  followers: {
    label: "TikTok Followers",
    description: "Organic-like follower packages from vetted sources.",
    packages: [
      { id: "f500", label: "500 Followers", base: 650, units: 500, unitLabel: "followers" },
      { id: "f1200", label: "1,200 Followers", base: 1450, units: 1200, unitLabel: "followers" }
    ]
  },
  likes: {
    label: "TikTok Likes",
    description: "Boost likes on your selected video with quality engagement.",
    packages: [
      { id: "l1000", label: "1,000 Likes", base: 200, units: 1000, unitLabel: "likes" },
      { id: "l3000", label: "3,000 Likes", base: 560, units: 3000, unitLabel: "likes" }
    ]
  }
};

export function SMMOrderForm() {
  const [category, setCategory] = useState<keyof typeof SERVICES>("views");
  const [service, setService] = useState(SERVICES.views.packages[0].id);
  const [quantity, setQuantity] = useState(1);
  const [link, setLink] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [orderStatus, setOrderStatus] = useState<string | null>(null);

  const categoryData = SERVICES[category];
  const currentService = categoryData.packages.find((s) => s.id === service) ?? categoryData.packages[0];
  const platformFee = 200;
  const totalUnits = currentService.units * quantity;

  function computeTotalDisplay() {
    const exoTotal = currentService.base * quantity;
    return exoTotal + platformFee;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    setOrderId(null);
    setOrderStatus(null);
    setLoading(true);

    try {
      const res = await fetch("/api/smm/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, service: currentService.id, quantity, link })
      });
      const data = await res.json();
      if (res.ok) {
        setOrderId(data.order?.id?.toString() ?? null);
        setOrderStatus(data.order?.status ?? null);
        setMessage(`Order placed successfully! Track it on the Orders page.`);
        setLink("");
      } else {
        setMessage(data.error || "Failed to create order");
      }
    } catch (err) {
      setMessage("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-surface/80 p-6 shadow-glow backdrop-blur">
      <div className="mb-6 rounded-3xl bg-ink/80 p-4">
        <p className="text-sm uppercase tracking-[0.3em] text-mint">SMM Order</p>
        <h3 className="mt-2 text-2xl font-display font-black">Promote Your TikTok Content</h3>
        <p className="mt-2 text-sm text-muted">Order the right ExoBooster package and pay a fixed KES 200 margin on each order.</p>
      </div>

      <form id="smm-order-form" onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="text-sm font-bold text-muted">Service category</label>
          <select
            value={category}
            onChange={(e) => {
              const nextCategory = e.target.value as keyof typeof SERVICES;
              setCategory(nextCategory);
              setService(SERVICES[nextCategory].packages[0].id);
            }}
            className="mt-2 w-full rounded-3xl border border-line bg-ink px-4 py-3 text-sm"
          >
            {Object.entries(SERVICES).map(([key, value]) => (
              <option key={key} value={key}>
                {value.label}
              </option>
            ))}
          </select>
          <p className="mt-2 text-xs text-muted">{categoryData.description}</p>
        </div>

        <div>
          <label className="text-sm font-bold text-muted">Package</label>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="mt-2 w-full rounded-3xl border border-line bg-ink px-4 py-3 text-sm"
          >
            {categoryData.packages.map((item) => (
              <option key={item.id} value={item.id}>
                {`${item.label} — KES ${item.base}`}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm font-bold text-muted">TikTok video or profile link</label>
          <input
            type="url"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="https://www.tiktok.com/@username/video/..."
            required
            className="mt-2 w-full rounded-3xl border border-line bg-ink px-4 py-3 text-sm"
          />
        </div>

        <div>
          <label className="text-sm font-bold text-muted">Quantity</label>
          <input
            type="number"
            value={quantity}
            min={1}
            onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
            className="mt-2 w-full rounded-3xl border border-line bg-ink px-4 py-3 text-sm"
          />
          <p className="mt-2 text-xs text-muted">
            Delivers {totalUnits.toLocaleString()} {currentService.unitLabel} total.
          </p>
        </div>

        <div className="rounded-3xl bg-white/5 p-4 text-sm text-white shadow-inner">
          <div className="flex items-center justify-between">
            <span>Package subtotal</span>
            <strong>KES {currentService.base * quantity}</strong>
          </div>
          <div className="mt-3 flex items-center justify-between text-sm text-muted">
            <span>Order margin</span>
            <span>KES {platformFee}</span>
          </div>
          <div className="mt-4 flex items-center justify-between text-lg font-black">
            <span>Total</span>
            <span>KES {computeTotalDisplay()}</span>
          </div>
          <p className="mt-3 text-xs text-muted">Total includes KES {platformFee} per order.</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Placing order…" : "Place Order"}
          </Button>
          <a href="/smm/orders" className="inline-flex items-center justify-center rounded-3xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-bold text-mint transition hover:bg-white/10">
            Track orders
          </a>
        </div>

        {message ? <p className="text-sm text-muted">{message}</p> : null}
        {orderId ? (
          <div className="rounded-3xl border border-mint/20 bg-mint/5 p-4 text-sm">
            <p className="font-bold">Order #{orderId} placed</p>
            {orderStatus ? <p className="text-sm text-muted mt-1">Current status: {orderStatus}</p> : null}
          </div>
        ) : null}
      </form>
    </div>
  );
}

export default SMMOrderForm;
