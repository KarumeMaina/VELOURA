"use client";
import { useState } from "react";
import { brand } from "@/config";

export default function PayoutCalculator() {
  const [subs, setSubs] = useState(500);
  const [price, setPrice] = useState(10);

  const gross = subs * price;
  const creator = (gross * brand.creatorShare) / 100;
  const fee = gross - creator;
  const money = (n: number) => `$${n.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;

  return (
    <div className="mt-8 rounded-2xl border border-line bg-panel p-6">
      <label className="block text-sm text-muted">Subscribers: {subs.toLocaleString()}</label>
      <input type="range" min={10} max={20000} step={10} value={subs}
        onChange={(e) => setSubs(Number(e.target.value))} className="mt-2 w-full accent-[#c9a96a]" />

      <label className="mt-6 block text-sm text-muted">Monthly price: ${price}</label>
      <input type="range" min={3} max={50} value={price}
        onChange={(e) => setPrice(Number(e.target.value))} className="mt-2 w-full accent-[#c9a96a]" />

      <div className="mt-8 grid grid-cols-3 gap-4 text-center">
        <div><p className="text-sm text-muted">Gross / month</p><p className="text-xl">{money(gross)}</p></div>
        <div><p className="text-sm text-muted">Platform share</p><p className="text-xl">{money(fee)}</p></div>
        <div><p className="text-sm text-gold">You keep</p><p className="text-2xl text-gold">{money(creator)}</p></div>
      </div>
      <p className="mt-6 text-xs text-muted">
        Illustrative estimate only. Excludes payment processing fees, taxes, refunds, and chargebacks. Actual earnings vary.
      </p>
    </div>
  );
}