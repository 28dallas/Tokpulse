"use client";

import { useMemo, useState } from "react";
import { Calculator, ExternalLink } from "lucide-react";
import { Badge, ButtonLink } from "@/components/ui";
import {
  calculateExoBoosterPrice,
  exoBoosterTikTokServices,
  formatUsd
} from "@/lib/exobooster-pricing";
import { compactNumber } from "@/lib/utils";

export function SmmCalculator() {
  const [serviceId, setServiceId] = useState(exoBoosterTikTokServices[0].id);
  const [quantity, setQuantity] = useState(1000);
  const [comments, setComments] = useState("Great video!\nThis helped a lot");
  const [discountPercent, setDiscountPercent] = useState(0);

  const quote = useMemo(
    () =>
      calculateExoBoosterPrice({
        serviceId,
        quantity,
        comments,
        discountPercent
      }),
    [comments, discountPercent, quantity, serviceId]
  );

  const service = quote.service;

  return (
    <section className="rounded-lg border border-line bg-white/[0.03] p-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <div className="flex items-center gap-2 text-sm font-bold text-mint">
            <Calculator size={16} /> ExoBooster SMM quote
          </div>
          <h2 className="mt-2 font-display text-2xl font-black">Match ExoSupplier pricing</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Uses ExoBooster&apos;s panel formula: quantity divided by 1,000, multiplied by the service rate.
          </p>
        </div>
        <ButtonLink href="https://exosupplier.com/services" variant="secondary" target="_blank" rel="noreferrer">
          Services <ExternalLink size={16} />
        </ButtonLink>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_260px]">
        <div className="space-y-4">
          <label className="block text-sm font-bold" htmlFor="exo-service">
            Service
          </label>
          <select
            id="exo-service"
            value={serviceId}
            onChange={(event) => setServiceId(Number(event.target.value))}
            className="focus-ring h-12 w-full rounded-md border border-line bg-ink px-3 text-sm"
          >
            {exoBoosterTikTokServices.map((item) => (
              <option key={item.id} value={item.id}>
                {item.id} - {item.name} - {formatUsd(item.ratePer1000Usd)} / 1K
              </option>
            ))}
          </select>

          {service.inputType === "comments" ? (
            <div>
              <label className="block text-sm font-bold" htmlFor="exo-comments">
                Comments
              </label>
              <textarea
                id="exo-comments"
                value={comments}
                onChange={(event) => setComments(event.target.value)}
                className="focus-ring mt-2 min-h-32 w-full rounded-md border border-line bg-ink p-3 text-sm"
              />
            </div>
          ) : (
            <div>
              <label className="block text-sm font-bold" htmlFor="exo-quantity">
                Quantity
              </label>
              <input
                id="exo-quantity"
                value={quantity}
                min={service.min}
                max={service.max}
                onChange={(event) => setQuantity(Number(event.target.value))}
                className="focus-ring mt-2 h-12 w-full rounded-md border border-line bg-ink px-3 text-sm"
                type="number"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-bold" htmlFor="exo-discount">
              Discount: {discountPercent}%
            </label>
            <input
              id="exo-discount"
              value={discountPercent}
              min={0}
              max={100}
              onChange={(event) => setDiscountPercent(Number(event.target.value))}
              className="mt-3 w-full accent-mint"
              type="range"
            />
          </div>
        </div>

        <div className="rounded-lg border border-mint/25 bg-mint/10 p-4">
          <Badge className={quote.valid ? "border-mint/30 text-mint" : "border-pink/30 text-pink"}>
            {quote.valid ? "Valid quantity" : "Outside min/max"}
          </Badge>
          <p className="mt-5 text-sm text-muted">Units</p>
          <p className="font-display text-3xl font-black">{compactNumber(quote.units)}</p>
          <p className="mt-5 text-sm text-muted">Total</p>
          <p className="font-display text-4xl font-black text-mint">{formatUsd(quote.totalUsd)}</p>
          {discountPercent ? (
            <p className="mt-2 text-sm text-muted">Before discount: {formatUsd(quote.subtotalUsd)}</p>
          ) : null}
          <div className="mt-5 space-y-2 text-sm text-muted">
            <p>Rate: {formatUsd(service.ratePer1000Usd)} / 1K</p>
            <p>
              Min {compactNumber(service.min)} - Max {compactNumber(service.max)}
            </p>
            <p>Average time: {service.averageTime}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
