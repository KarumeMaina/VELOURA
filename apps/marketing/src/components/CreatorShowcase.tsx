"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Search } from "lucide-react";
import { SITE_CONFIG } from "../config";
import {
  CONTENT_CATEGORIES,
  INITIAL_ZONES,
  MODELS_CATALOG,
} from "../data/catalog";

interface CreatorShowcaseProps {
  isSnippet?: boolean;
  initialCategory?: string;
  initialZone?: string;
}

export function CreatorShowcase({
  isSnippet = false,
  initialCategory = "All Categories",
  initialZone = "All Zones",
}: CreatorShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedZone, setSelectedZone] = useState<string>(initialZone);
  const [liveOnly, setLiveOnly] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const zoneOptions = ["All Zones", ...INITIAL_ZONES.map((z) => z.title)];

  const filteredModels = MODELS_CATALOG.filter((m) => {
    const matchesCat =
      selectedCategory === "All Categories" || m.category === selectedCategory;
    const matchesZone = selectedZone === "All Zones" || m.zone === selectedZone;
    const matchesLive = !liveOnly || m.isLive;
    const matchesSearch =
      m.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.handle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.zone.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.tagline.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCat && matchesZone && matchesLive && matchesSearch;
  });

  const displayedModels = isSnippet
    ? filteredModels.slice(0, 4)
    : filteredModels;

  const resetFilters = () => {
    setSelectedCategory("All Categories");
    setSelectedZone("All Zones");
    setLiveOnly(false);
    setSearchQuery("");
  };

  return (
    <section id="showcase" className="border-t border-white/10 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {!isSnippet && (
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#A19E98] transition-colors hover:text-[#C5A467]"
          >
            ← Back to Home
          </Link>
        )}

        {/* Header Row */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C5A467]">
              {isSnippet ? "Featured Roster" : "Complete Admin-Managed Roster"}
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal text-[#F5F2EB] sm:text-5xl">
              {isSnippet ? "Discover Independent Models" : "All Verified Models"}
            </h2>
            <p className="mt-1.5 text-xs text-[#73706B]">
              {isSnippet
                ? "Browse by content category or explore the full roster filtered by location zone"
                : "Filter verified models simultaneously by content category, location zone, or live status"}
            </p>
          </div>

          {isSnippet ? (
            <Link
              href="/models"
              className="group inline-flex items-center gap-2 self-start lg:self-auto rounded-full border border-[#C5A467]/50 bg-[#C5A467]/10 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#C5A467] transition-all hover:bg-[#C5A467] hover:text-[#0B0B0E]"
            >
              View All Models ({MODELS_CATALOG.length})
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          ) : (
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#73706B]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, @handle, category, zone..."
                  className="w-full rounded-full border border-white/15 bg-[#131318] py-2.5 pl-11 pr-4 text-sm text-[#F5F2EB] placeholder-[#73706B] focus:border-[#C5A467] focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setLiveOnly((prev) => !prev)}
                className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  liveOnly
                    ? "border-rose-400 bg-rose-500/15 text-rose-200"
                    : "border-white/15 bg-[#131318] text-[#A19E98] hover:border-rose-400 hover:text-rose-300"
                }`}
              >
                <span className="h-2 w-2 rounded-full bg-rose-500" />
                Live Now Only
              </button>
            </div>
          )}
        </div>

        {/* Filter Controls */}
        {isSnippet ? (
          <div className="mt-8">
            <span className="mb-2.5 block text-[11px] uppercase tracking-widest text-[#73706B]">
              Filter by Content Category
            </span>
            <div className="flex flex-wrap gap-2">
              {CONTENT_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    type="button"
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-4 py-1.5 text-xs transition-colors ${
                      active
                        ? "bg-[#C5A467] font-semibold text-[#0B0B0E]"
                        : "border border-white/15 text-[#A19E98] hover:border-white/30 hover:text-[#F5F2EB]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 rounded-2xl border border-white/10 bg-[#131318]/60 p-5 md:grid-cols-2">
            <div>
              <span className="mb-2.5 block text-[11px] font-semibold uppercase tracking-widest text-[#C5A467]">
                1. Filter by Content Category
              </span>
              <div className="flex flex-wrap gap-2">
                {CONTENT_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      type="button"
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`rounded-full px-3.5 py-1.5 text-xs transition-colors ${
                        active
                          ? "bg-[#C5A467] font-semibold text-[#0B0B0E]"
                          : "border border-white/15 text-[#A19E98] hover:border-white/30 hover:text-[#F5F2EB]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="mb-2.5 block text-[11px] font-semibold uppercase tracking-widest text-[#C5A467]">
                2. Filter by Location Zone
              </span>
              <div className="flex flex-wrap gap-2">
                {zoneOptions.map((zone) => {
                  const active = selectedZone === zone;
                  return (
                    <button
                      type="button"
                      key={zone}
                      onClick={() => setSelectedZone(zone)}
                      className={`rounded-full px-3.5 py-1.5 text-xs transition-colors ${
                        active
                          ? "bg-[#C5A467] font-semibold text-[#0B0B0E]"
                          : "border border-white/15 text-[#A19E98] hover:border-white/30 hover:text-[#F5F2EB]"
                      }`}
                    >
                      {zone}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {!isSnippet && (
          <div className="mt-6 flex items-center justify-between text-xs text-[#A19E98]">
            <span>
              Showing {displayedModels.length} of {MODELS_CATALOG.length} verified models
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="text-[#C5A467] hover:underline"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Model Cards Grid */}
        {displayedModels.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-white/10 bg-[#131318] p-12 text-center text-sm text-[#A19E98]">
            No verified models match your selected category and location zone.
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {displayedModels.map((model) => (
              <div
                key={model.id}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#131318] p-5 transition-all hover:border-[#C5A467]/50 hover:-translate-y-1"
              >
                <div>
                  <div
                    className={`relative flex h-52 w-full items-center justify-center overflow-hidden rounded-xl border border-white/5 bg-gradient-to-br ${model.gradient}`}
                  >
                    <span className="font-serif text-4xl tracking-widest text-[#C5A467]/60 transition-transform duration-500 group-hover:scale-110">
                      {model.initials}
                    </span>

                    {model.isLive && (
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-rose-500/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                        Live Now
                      </span>
                    )}

                    <span className="absolute top-3 left-3 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-medium text-[#C5A467] backdrop-blur-sm">
                      {model.category}
                    </span>

                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-black/70 px-3 py-1 text-[11px] text-[#F5F2EB] backdrop-blur-sm">
                      <MapPin className="h-3 w-3 text-[#C5A467]" />
                      {model.zone}
                    </span>
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif text-xl text-[#F5F2EB]">
                        {model.displayName}
                      </h3>
                      <span className="shrink-0 rounded-full border border-[#C5A467]/40 bg-[#C5A467]/10 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[#C5A467]">
                        Verified 18+
                      </span>
                    </div>
                    <p className="text-xs text-[#73706B]">
                      @{model.handle} • {model.postCount} Posts
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#A19E98]">
                      {model.tagline}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-[#73706B]">
                      Membership
                    </span>
                    <span className="text-sm font-semibold text-[#F5F2EB]">
                      {model.monthlyPrice}
                    </span>
                  </div>

                  <a
                    href={`${SITE_CONFIG.platformUrl}/@${model.handle}`}
                    className="rounded-full border border-[#C5A467] px-4 py-2 text-xs font-medium text-[#C5A467] transition-colors group-hover:bg-[#C5A467] group-hover:text-[#0B0B0E]"
                  >
                    Enter Profile →
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}