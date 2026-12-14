"use client";

import { useState } from "react";
import { SITE_CONFIG } from "../config";

export function PayoutCalculator() {
  const [subscribers, setSubscribers] = useState<number>(350);
  const [subPrice, setSubPrice] = useState<number>(1800);
  const [monthlyPpvAndTips, setMonthlyPpvAndTips] = useState<number>(150000);

  const grossMonthly = subscribers * subPrice + monthlyPpvAndTips;
  const velouraNet = grossMonthly * (SITE_CONFIG.economics.creatorSharePercent / 100);
  const standardNet = grossMonthly * (SITE_CONFIG.economics.competitorSharePercent / 100);
  const annualDifference = (velouraNet - standardNet) * 12;

  const formatKSH = (val: number) =>
    `KSH ${Math.round(val).toLocaleString("en-KE")}`;

  return (
    <section id="calculator" className="border-t border-white/10 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C5A467]">
            Transparent Economics (KSH)
          </p>
          <h2 className="mt-2 font-serif text-4xl font-normal text-[#F5F2EB]">
            Keep {SITE_CONFIG.economics.creatorSharePercent}% of Every Shilling You Earn
          </h2>
          <p className="mt-3 text-sm text-[#A19E98]">
            Estimate your monthly take-home pay in Kenyan Shillings compared to standard 80/20 creator platforms.
          </p>
        </div>

        <div className="mt-14 grid gap-10 rounded-3xl border border-white/10 bg-[#131318] p-6 sm:p-8 md:grid-cols-12 md:p-12">
          <div className="space-y-8 md:col-span-7">
            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="subs-slider" className="text-[#A19E98]">
                  Active Monthly Subscribers
                </label>
                <span className="font-semibold text-[#F5F2EB]">
                  {subscribers.toLocaleString()} fans
                </span>
              </div>
              <input
                id="subs-slider"
                type="range"
                min={25}
                max={5000}
                step={25}
                value={subscribers}
                onChange={(e) => setSubscribers(Number(e.target.value))}
                className="mt-3 w-full cursor-pointer accent-[#C5A467]"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="price-slider" className="text-[#A19E98]">
                  Monthly Subscription Price (KSH)
                </label>
                <span className="font-semibold text-[#F5F2EB]">
                  {formatKSH(subPrice)}/mo
                </span>
              </div>
              <input
                id="price-slider"
                type="range"
                min={500}
                max={10000}
                step={100}
                value={subPrice}
                onChange={(e) => setSubPrice(Number(e.target.value))}
                className="mt-3 w-full cursor-pointer accent-[#C5A467]"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="ppv-slider" className="text-[#A19E98]">
                  Monthly PPV Unlocks &amp; Direct Tips (KSH)
                </label>
                <span className="font-semibold text-[#F5F2EB]">
                  {formatKSH(monthlyPpvAndTips)}
                </span>
              </div>
              <input
                id="ppv-slider"
                type="range"
                min={0}
                max={500000}
                step={5000}
                value={monthlyPpvAndTips}
                onChange={(e) => setMonthlyPpvAndTips(Number(e.target.value))}
                className="mt-3 w-full cursor-pointer accent-[#C5A467]"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#C5A467]/30 bg-[#0B0B0E] p-6 md:col-span-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-[#A19E98]">
                <span>Gross Monthly Volume</span>
                <span>{formatKSH(grossMonthly)}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-[#73706B]">
                <span>Standard 80% Platform Payout</span>
                <span>{formatKSH(standardNet)}/mo</span>
              </div>

              <div className="border-t border-white/10 pt-4">
                <span className="text-xs uppercase tracking-widest text-[#C5A467]">
                  Your {SITE_CONFIG.name} Net ({SITE_CONFIG.economics.creatorSharePercent}%)
                </span>
                <div className="mt-1 font-serif text-3xl sm:text-4xl text-[#F5F2EB]">
                  {formatKSH(velouraNet)}
                  <span className="font-sans text-sm text-[#A19E98]">/mo</span>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-[#C5A467]/20 bg-[#C5A467]/10 p-4">
              <p className="text-xs text-[#E3C992]">
                You keep an extra{" "}
                <strong className="font-semibold">
                  {formatKSH(annualDifference)} per year
                </strong>{" "}
                compared to an 80/20 split.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}