"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Globe, Lock, Percent, Shield, Sliders } from "lucide-react";
import { SITE_CONFIG } from "../config";

const TAB_DATA = {
  creators: {
    eyebrow: "For Independent Talent",
    subtitle:
      "Transition your audience seamlessly with institutional-grade leak protection, chargeback defense, and an industry-leading 85% payout split.",
    cards: [
      {
        icon: Percent,
        title: "Keep 85% of Every Shilling",
        desc: "Earn 85% across recurring subscriptions, locked pay-per-view sets, and direct fan tips with transparent statements.",
      },
      {
        icon: Lock,
        title: "Expiring HLS Video & Watermarks",
        desc: "Every stream is signed with short-lived access tokens so video links cannot be scraped or shared.",
      },
      {
        icon: Shield,
        title: "Chargeback & DMCA Shield",
        desc: "Automated takedown enforcement and active dispute representation protect your cleared balance.",
      },
    ],
  },
  operators: {
    eyebrow: "For White-Label SaaS Operators",
    subtitle:
      "Operate your own regional or niche subscription network on your custom domain—backed by PostgreSQL Row-Level Security isolation and turnkey compliance workflows.",
    cards: [
      {
        icon: Globe,
        title: "Custom Domain & White-Label UI",
        desc: "Launch under your own brand identity, logo, and domain while we handle infrastructure and video scaling.",
      },
      {
        icon: Sliders,
        title: "Bring Your Own Merchant Account",
        desc: "Plug in your approved high-risk processor (CCBill, Segpay, or Crypto) for direct merchant settlement.",
      },
      {
        icon: CheckCircle2,
        title: "Turnkey 2257 & Age Assurance Hooks",
        desc: "Integrated creator KYC gates, pre-publish moderation queues, and geo-aware 18+ age checks built in.",
      },
    ],
  },
};

export function AudienceTabsSection() {
  const [activeTab, setActiveTab] = useState<"creators" | "operators">("creators");
  const current = TAB_DATA[activeTab];

  return (
    <section id="why-veloura" className="border-t border-white/10 bg-[#0D0D11] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C5A467]">
              {current.eyebrow}
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal text-[#F5F2EB]">
              Why Industry Leaders Choose {SITE_CONFIG.name}
            </h2>
          </div>

          <div className="inline-flex rounded-full border border-white/15 bg-[#131318] p-1">
            <button
              type="button"
              onClick={() => setActiveTab("creators")}
              className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all ${
                activeTab === "creators"
                  ? "bg-[#C5A467] text-[#0B0B0E]"
                  : "text-[#A19E98] hover:text-[#F5F2EB]"
              }`}
            >
              For Creators
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("operators")}
              className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all ${
                activeTab === "operators"
                  ? "bg-[#C5A467] text-[#0B0B0E]"
                  : "text-[#A19E98] hover:text-[#F5F2EB]"
              }`}
            >
              For Platform Operators
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mt-8"
          >
            <p className="max-w-2xl text-sm leading-relaxed text-[#A19E98]">
              {current.subtitle}
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {current.cards.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl border border-white/10 bg-[#131318] p-7 transition-all hover:border-[#C5A467]/40 hover:-translate-y-1"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#C5A467]/30 bg-[#C5A467]/10 text-[#C5A467]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-6 font-serif text-2xl text-[#F5F2EB]">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A19E98]">
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}