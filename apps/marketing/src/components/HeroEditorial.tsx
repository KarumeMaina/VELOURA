"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { SITE_CONFIG } from "../config";
import { MODELS_CATALOG } from "../data/catalog";

const HERO_BG_SLIDES = [
  "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1800&q=80",
  "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1800&q=80",
  "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1800&q=80",
];

const MARQUEE_ITEMS = [
  "85% CREATOR PAYOUTS",
  "•",
  "18+ VERIFIED ECOSYSTEM",
  "•",
  "DRM & HLS STREAM PROTECTION",
  "•",
  "INSTANT KSH SETTLEMENTS",
  "•",
  "NAIROBI • MOMBASA • GLOBAL ZONES",
  "•",
];

export function HeroEditorial() {
  const topModels = MODELS_CATALOG.filter((m) => m.topRank !== null).sort(
    (a, b) => (a.topRank ?? 99) - (b.topRank ?? 99)
  );

  const [bgIndex, setBgIndex] = useState(0);
  const [modelIndex, setModelIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-rotate faceless massage & spa background banner
  useEffect(() => {
    const bgTimer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % HERO_BG_SLIDES.length);
    }, 5500);
    return () => clearInterval(bgTimer);
  }, []);

  // Auto-rotate Top Models of the Month card
  useEffect(() => {
    if (isPaused) return;
    const modelTimer = setInterval(() => {
      setModelIndex((prev) => (prev + 1) % topModels.length);
    }, 4200);
    return () => clearInterval(modelTimer);
  }, [isPaused, topModels.length]);

  const activeModel = topModels[modelIndex];

  return (
    <section className="relative overflow-hidden border-b border-white/10 pt-14 pb-0 md:pt-24">
      {/* Rotating Faceless Massage & Spa Background Banner */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {HERO_BG_SLIDES.map((url, idx) => (
          <div
            key={url}
            className={`absolute inset-0 scale-105 bg-cover bg-center transition-opacity duration-1000 ${
              idx === bgIndex ? "opacity-35" : "opacity-0"
            }`}
            style={{ backgroundImage: `url('${url}')` }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0E] via-[#0B0B0E]/85 to-[#0B0B0E]/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0E] via-transparent to-[#0B0B0E]/80" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C5A467]/30 bg-[#C5A467]/10 px-4 py-1.5 text-[11px] font-medium tracking-[0.18em] text-[#E3C992] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#C5A467]" />
              Next-Generation Creator Publishing &amp; SaaS
            </div>

            <h1 className="font-serif text-5xl font-normal leading-[1.08] tracking-tight text-[#F5F2EB] sm:text-6xl lg:text-7xl">
              Where Independent Creators{" "}
              <span className="italic text-[#C5A467]">Own</span> Their Audience.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#A19E98] sm:text-lg">
              {SITE_CONFIG.name} combines an editorial, high-margin subscription experience for
              verified adult creators with turnkey white-label infrastructure for
              independent platform operators worldwide.
            </p>

            <div className="flex flex-col gap-4 pt-2 sm:flex-row">
              <Link
                href="/models"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#C5A467] px-8 py-4 text-xs font-semibold uppercase tracking-widest text-[#0B0B0E] transition-all hover:bg-[#D9BA7E]"
              >
                Explore All Models
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <a
                href="#apply"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-4 text-xs font-semibold uppercase tracking-widest text-[#F5F2EB] transition-colors hover:border-[#C5A467] hover:text-[#C5A467]"
              >
                Apply or Launch a Brand
              </a>
            </div>

            <div className="grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8">
              <div>
                <p className="font-serif text-2xl text-[#F5F2EB] sm:text-3xl">
                  {SITE_CONFIG.economics.creatorSharePercent}%
                </p>
                <p className="text-xs text-[#73706B]">Creator Net Share</p>
              </div>
              <div>
                <p className="font-serif text-2xl text-[#F5F2EB] sm:text-3xl">
                  {SITE_CONFIG.economics.payoutHoldDays} Days
                </p>
                <p className="text-xs text-[#73706B]">Clearing Window</p>
              </div>
              <div>
                <p className="font-serif text-2xl text-[#F5F2EB] sm:text-3xl">100%</p>
                <p className="text-xs text-[#73706B]">2257 &amp; Age Verified</p>
              </div>
            </div>
          </div>

          {/* Right Card: Rotating Top Models of the Month */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md rounded-3xl border border-white/15 bg-gradient-to-b from-[#1A181D] to-[#0E0E12] p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C5A467]/40 bg-[#C5A467]/15 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#C5A467] uppercase">
                  #{activeModel.topRank} Top Model • Monthly
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setModelIndex((prev) => (prev - 1 + topModels.length) % topModels.length)
                    }
                    aria-label="Previous Top Model"
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-[#A19E98] transition-colors hover:border-[#C5A467] hover:text-[#C5A467]"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setModelIndex((prev) => (prev + 1) % topModels.length)}
                    aria-label="Next Top Model"
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-[#A19E98] transition-colors hover:border-[#C5A467] hover:text-[#C5A467]"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeModel.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C5A467]/50 bg-[#C5A467]/15 font-serif text-lg text-[#C5A467]">
                        {activeModel.initials}
                      </div>
                      <div>
                        <p className="font-serif text-xl text-[#F5F2EB]">
                          {activeModel.displayName}
                        </p>
                        <p className="text-xs text-[#73706B]">
                          @{activeModel.handle} • {activeModel.zone}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#C5A467]/15 px-3 py-1 text-xs font-semibold text-[#C5A467]">
                      {activeModel.monthlyPrice}
                    </span>
                  </div>

                  <div
                    className={`mt-5 flex h-60 flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-br ${activeModel.gradient} p-5`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-black/65 px-3 py-1 text-[10px] uppercase tracking-wider text-[#F5F2EB] backdrop-blur-md">
                        {activeModel.category}
                      </span>
                      {activeModel.isLive && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-white">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                          Live Now
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="font-serif text-2xl leading-snug text-[#F5F2EB]">
                        “{activeModel.quote}”
                      </p>
                      <p className="mt-1.5 text-xs text-[#A19E98]">
                        {activeModel.postCount} Exclusive Releases • Protected HLS Stream
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Dots + Profile Deep Link */}
              <div className="mt-4 flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  {topModels.map((m, idx) => (
                    <button
                      type="button"
                      key={m.id}
                      onClick={() => setModelIndex(idx)}
                      aria-label={`Select ${m.displayName}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === modelIndex ? "w-6 bg-[#C5A467]" : "w-2 bg-white/25"
                      }`}
                    />
                  ))}
                </div>
                <a
                  href={`${SITE_CONFIG.platformUrl}/@${activeModel.handle}`}
                  className="text-xs font-semibold uppercase tracking-wider text-[#C5A467] hover:text-[#D9BA7E]"
                >
                  Enter Profile →
                </a>
              </div>

              {/* KSH Weekly Settlement Pill */}
              <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#C5A467]/30 bg-[#0B0B0E]/95 px-4 py-3 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C5A467]/20 text-[#C5A467]">
                    <TrendingUp className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#F5F2EB]">
                      Weekly Settlement Dispatched
                    </p>
                    <p className="text-[11px] text-[#73706B]">
                      85% Creator Share • M-Pesa / Bank
                    </p>
                  </div>
                </div>
                <span className="font-serif text-lg font-semibold text-[#C5A467]">
                  +KSH 184,500
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee Ticker */}
      <div className="relative z-10 overflow-hidden border-t border-white/10 bg-[#08080A]/95 py-3.5">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex w-max gap-8 whitespace-nowrap text-xs tracking-[0.25em] text-[#A19E98]"
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className={item === "•" ? "text-[#C5A467]" : ""}>
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}