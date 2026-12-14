"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Radio, Ticket } from "lucide-react";
import { SITE_CONFIG } from "../config";
import { LIVESHOWS_CATALOG } from "../data/catalog";

interface LiveshowSectionProps {
  isSnippet?: boolean;
}

export function LiveshowSection({ isSnippet = false }: LiveshowSectionProps) {
  const [statusFilter, setStatusFilter] = useState<"ALL" | "LIVE_NOW" | "UPCOMING">("ALL");

  const filteredShows =
    statusFilter === "ALL"
      ? LIVESHOWS_CATALOG
      : LIVESHOWS_CATALOG.filter((s) => s.status === statusFilter);

  const displayedShows = isSnippet
    ? LIVESHOWS_CATALOG.slice(0, 2)
    : filteredShows;

  return (
    <section id="liveshow-snippet" className="border-t border-white/10 py-24">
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
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-rose-400">
              <Radio className="h-4 w-4 animate-pulse" />
              Interactive Broadcasts
            </div>
            <h2 className="mt-2 font-serif text-4xl font-normal text-[#F5F2EB] sm:text-5xl">
              {isSnippet ? "Live & Upcoming Shows" : "Liveshow Lobby & Schedule"}
            </h2>
          </div>

          {isSnippet ? (
            <Link
              href="/liveshow"
              className="group inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-white/20 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#F5F2EB] transition-colors hover:border-[#C5A467] hover:text-[#C5A467]"
            >
              Full Liveshow Schedule
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          ) : (
            <div className="inline-flex self-start md:self-auto rounded-full border border-white/15 bg-[#131318] p-1">
              {(["ALL", "LIVE_NOW", "UPCOMING"] as const).map((tab) => (
                <button
                  type="button"
                  key={tab}
                  onClick={() => setStatusFilter(tab)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    statusFilter === tab
                      ? "bg-[#C5A467] text-[#0B0B0E]"
                      : "text-[#A19E98] hover:text-[#F5F2EB]"
                  }`}
                >
                  {tab === "ALL"
                    ? `All (${LIVESHOWS_CATALOG.length})`
                    : tab === "LIVE_NOW"
                    ? "Live Now"
                    : "Upcoming"}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {displayedShows.map((show) => {
            const isLive = show.status === "LIVE_NOW";
            return (
              <div
                key={show.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#131318] p-7 transition-all hover:border-[#C5A467]/40"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {isLive ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/40 bg-rose-500/20 px-3 py-1 text-xs font-semibold text-rose-300">
                        <span className="h-2 w-2 animate-ping rounded-full bg-rose-400" />
                        LIVE NOW • {show.viewersOrRsvp}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-xs text-[#A19E98]">
                        <Calendar className="h-3.5 w-3.5 text-[#C5A467]" />
                        {show.scheduledTime}
                      </span>
                    )}

                    <span className="inline-flex items-center gap-1.5 text-xs text-[#C5A467]">
                      <Ticket className="h-3.5 w-3.5" />
                      {show.ticketType}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-2xl text-[#F5F2EB]">
                    {show.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#A19E98]">
                    Hosted by{" "}
                    <span className="font-medium text-[#F5F2EB]">
                      {show.modelName}
                    </span>{" "}
                    (@{show.modelHandle}) • {show.zone}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-xs text-[#73706B]">
                    {show.viewersOrRsvp}
                  </span>
                  <a
                    href={`${SITE_CONFIG.platformUrl}/@${show.modelHandle}/live`}
                    className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                      isLive
                        ? "bg-[#C5A467] text-[#0B0B0E] hover:bg-[#D9BA7E]"
                        : "border border-[#C5A467] text-[#C5A467] hover:bg-[#C5A467] hover:text-[#0B0B0E]"
                    }`}
                  >
                    {isLive ? "Join Stream →" : "Set Reminder →"}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}