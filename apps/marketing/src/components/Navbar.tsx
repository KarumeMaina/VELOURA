"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "../config";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/models", label: "Models" },
  { href: "/zones", label: "Zones" },
  { href: "/liveshow", label: "Liveshow", hasLiveDot: true },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0B0E]/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="font-serif text-2xl tracking-[0.22em] text-[#F5F2EB] transition-colors hover:text-[#C5A467]"
        >
          {SITE_CONFIG.name}
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex items-center gap-2 py-1 transition-colors ${
                  isActive
                    ? "font-medium text-[#C5A467]"
                    : "text-[#A19E98] hover:text-[#F5F2EB]"
                }`}
              >
                {item.label}
                {item.hasLiveDot && (
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500" />
                  </span>
                )}
              </Link>
            );
          })}
          <Link
            href="/legal/2257"
            className="text-[#A19E98] transition-colors hover:text-[#F5F2EB]"
          >
            Compliance
          </Link>
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href={`${SITE_CONFIG.platformUrl}/login`}
            className="hidden sm:inline-block px-2 py-2 text-sm text-[#F5F2EB] transition-colors hover:text-[#C5A467]"
          >
            Member Login
          </a>
          <Link
            href="/#apply"
            className="rounded-full bg-[#C5A467] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B0B0E] transition-all hover:bg-[#D9BA7E]"
          >
            Apply / Launch
          </Link>
        </div>
      </div>

      {/* Mobile Navigation Bar */}
      <div className="flex md:hidden items-center justify-around border-t border-white/10 py-2.5 text-xs">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-1.5 ${
                isActive ? "font-semibold text-[#C5A467]" : "text-[#A19E98]"
              }`}
            >
              {item.label}
              {item.hasLiveDot && (
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
              )}
            </Link>
          );
        })}
      </div>
    </header>
  );
}