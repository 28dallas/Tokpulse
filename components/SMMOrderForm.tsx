"use client";

import { useState } from "react";
import { Button } from "@/components/ui";

const SERVICES = {
  views: [{ id: "v1000", label: "1,000 High-Retention Views", base: 250 }],
  followers: [{ id: "f500", label: "500 Followers (High Quality)", base: 650 }],
  likes: [{ id: "l1000", label: "1,000 Likes", base: 200 }]
};

export function SMMOrderForm() {
  const [category, setCategory] = useState<keyof typeof SERVICES>("views");
  const [service, setService] = useState(SERVICES.views[0].id);
  const [quantity, setQuantity] = useState(1);
  const [link, setLink] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  function currentService() {
    return SERVICES[category].find((s) => s.id === service) ?? SERVICES[category][0];
  }

  function computeTotalDisplay() {
    const svc = currentService();
    const exoTotal = svc.base * quantity; // simulated exo price
    const amountCharged = exoTotal + 200; // KES 200 profit per order
    return amountCharged;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    setLoading(true);
    try {
      const res = await fetch("/api/smm/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, service: currentService().id, quantity, link })
      });
      const data = await res.json();
      if (res.ok) {
        setMessage(`Order placed — you will be charged KES ${data.amount_charged}`);
        setLink("");
      } else {
        setMessage(data.error || "Failed to create order");
      }
    } catch (err) {
      setMessage("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-lg border border-line bg-white/[0.03] p-6">
      <h3 className="font-display text-xl font-black">Promote Your TikTok Content</h3>
      <p className="mt-2 text-sm text-muted">Fast, vetted SMM packages. We add a KES 200 platform fee to every order.</p>
      <form id="smm-order-form" onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="text-sm font-bold text-muted">Select Service Category</label>
          <select value={category} onChange={(e) => { setCategory(e.target.value as any); const s = SERVICES[e.target.value as keyof typeof SERVICES][0]; setService(s.id); }} className="mt-2 w-full rounded-md border border-line bg-ink px-3 py-2 text-sm">
            <option value="views">TikTok Views (Fast Delivery)</option>
            <option value="followers">TikTok Followers (High Quality)</option>
            <option value="likes">TikTok Likes</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-bold text-muted">Select Package</label>
          <select value={service} onChange={(e) => setService(e.target.value)} className="mt-2 w-full rounded-md border border-line bg-ink px-3 py-2 text-sm">
            {SERVICES[category].map((s) => (
              <option key={s.id} value={s.id} data-base-price={s.base}>{`${s.label} — KES ${s.base}`}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm font-bold text-muted">TikTok Video or Profile Link</label>
          <input type="url" value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://www.tiktok.com/@username/video/..." required className="mt-2 w-full rounded-md border border-line bg-ink px-3 py-2 text-sm" />
        </div>

        <div>
          <label className="text-sm font-bold text-muted">Quantity (Multiplier per package)</label>
          <input type="number" value={quantity} min={1} onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))} className="mt-2 w-full rounded-md border border-line bg-ink px-3 py-2 text-sm" />
        </div>

        <div className="price-display text-sm">
          Total Price: <strong className="ml-2">KES {computeTotalDisplay()}</strong>
        </div>

        <div>
          <Button type="submit" disabled={loading} className="mt-2 w-full">
            {loading ? "Placing order…" : "Place Order"}
          </Button>
        </div>
        {message ? <p className="mt-2 text-sm text-muted">{message}</p> : null}
      </form>
    </div>
  );
}

export default SMMOrderForm;
