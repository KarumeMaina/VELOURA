"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Plus, X } from "lucide-react";
import { INITIAL_ZONES, LocationZone } from "../data/catalog";

interface ZonesSectionProps {
  isSnippet?: boolean;
}

export function ZonesSection({ isSnippet = false }: ZonesSectionProps) {
  const [zones, setZones] = useState<LocationZone[]>(INITIAL_ZONES);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [newZoneName, setNewZoneName] = useState("");
  const [newZoneTagline, setNewZoneTagline] = useState("");

  const displayedZones = isSnippet
    ? zones.filter((z) => z.featuredOnHome).slice(0, 3)
    : zones;

  const handleAddZone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newZoneName.trim()) return;

    const created: LocationZone = {
      slug: newZoneName.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      title: newZoneName.trim(),
      tagline: newZoneTagline.trim() || "Active Operational Creator Hub",
      description: `Verified creators operating in ${newZoneName.trim()} with studio sessions, direct messaging, and live broadcasts.`,
      modelCount: 12,
      featuredOnHome: true,
    };

    setZones([created, ...zones]);
    setNewZoneName("");
    setNewZoneTagline("");
    setDrawerOpen(false);
  };

  return (
    <section id="zones-snippet" className="border-t border-white/10 bg-[#0D0D11] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {!isSnippet && (
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#A19E98] transition-colors hover:text-[#C5A467]"
          >
            ← Back to Home
          </Link>
        )}

        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C5A467]">
              Active Presence &amp; Hubs
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal text-[#F5F2EB] sm:text-5xl">
              {isSnippet ? "Explore Location Zones" : "Location Zones"}
            </h2>
            <p className="mt-1.5 text-xs text-[#73706B]">
              Verified creator hubs managed by the company admin across active cities &amp; neighborhoods
            </p>
          </div>

          {isSnippet ? (
            <Link
              href="/zones"
              className="group inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-white/20 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#F5F2EB] transition-colors hover:border-[#C5A467] hover:text-[#C5A467]"
            >
              Explore All Zones ({zones.length})
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-[#C5A467]/50 bg-[#C5A467]/10 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#C5A467] transition-colors hover:bg-[#C5A467] hover:text-[#0B0B0E]"
            >
              <Plus className="h-4 w-4" />
              Add Location Zone (Admin Preview)
            </button>
          )}
        </div>

        {/* Interactive Company Admin Zone Drawer */}
        {!isSnippet && drawerOpen && (
          <div className="mt-8 rounded-3xl border border-[#C5A467]/40 bg-[#131318] p-6 sm:p-8 shadow-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-[#C5A467]">
                  Company Admin Control Preview
                </span>
                <h3 className="font-serif text-2xl text-[#F5F2EB]">
                  Add New Operational Location Zone
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex items-center gap-1 text-xs text-[#A19E98] hover:text-[#F5F2EB]"
              >
                <X className="h-4 w-4" /> Close
              </button>
            </div>

            <form onSubmit={handleAddZone} className="mt-6 grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#A19E98]">
                  Zone / Neighborhood Name
                </label>
                <input
                  required
                  type="text"
                  value={newZoneName}
                  onChange={(e) => setNewZoneName(e.target.value)}
                  placeholder="e.g. Lavington, Nairobi"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0B0E] px-4 py-2.5 text-sm text-[#F5F2EB] placeholder-[#52504C] focus:border-[#C5A467] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#A19E98]">
                  Hub Tagline
                </label>
                <input
                  required
                  type="text"
                  value={newZoneTagline}
                  onChange={(e) => setNewZoneTagline(e.target.value)}
                  placeholder="e.g. Private Residences & Studio Suites"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0B0E] px-4 py-2.5 text-sm text-[#F5F2EB] placeholder-[#52504C] focus:border-[#C5A467] focus:outline-none"
                />
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#C5A467] py-2.5 text-xs font-semibold uppercase tracking-widest text-[#0B0B0E] transition-colors hover:bg-[#D9BA7E]"
                >
                  Publish Zone Live
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {displayedZones.map((zone) => (
            <div
              key={zone.slug}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#131318] p-7 transition-all hover:border-[#C5A467]/40"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C5A467]/30 bg-[#C5A467]/10 px-3 py-1 text-xs font-medium text-[#C5A467]">
                    <MapPin className="h-3.5 w-3.5" />
                    Active Hub
                  </span>
                  <span className="text-xs text-[#A19E98]">
                    {zone.modelCount} Active Models
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-2xl text-[#F5F2EB]">
                  {zone.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#C5A467]">
                  {zone.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#A19E98]">
                  {zone.description}
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <Link
                  href={`/models?zone=${encodeURIComponent(zone.title)}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F5F2EB] transition-colors hover:text-[#C5A467]"
                >
                  Browse Models in {zone.title} →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}