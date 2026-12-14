import Link from "next/link";
import { SITE_CONFIG } from "../config";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#08080A] text-[#A19E98]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="space-y-4 md:col-span-2">
            <div className="font-serif text-2xl tracking-[0.2em] text-[#F5F2EB]">
              {SITE_CONFIG.name}
            </div>
            <p className="max-w-md text-sm leading-relaxed">
              An independent subscription publishing platform &amp; white-label SaaS infrastructure built for adult creators, digital artists, and direct fan communities. Strictly 18+ verified access.
            </p>
            <div className="space-y-1 pt-2 text-xs text-[#73706B]">
              <p>Operated by {SITE_CONFIG.legalEntity}</p>
              <p>Custodian of Records: {SITE_CONFIG.custodianAddress}</p>
              <p>Compliance &amp; Law Enforcement Inquiries: {SITE_CONFIG.supportEmail}</p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#F5F2EB]">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="transition-colors hover:text-[#C5A467]">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link href="/models" className="transition-colors hover:text-[#C5A467]">
                  All Models Directory
                </Link>
              </li>
              <li>
                <Link href="/zones" className="transition-colors hover:text-[#C5A467]">
                  Location Zones
                </Link>
              </li>
              <li>
                <Link href="/liveshow" className="transition-colors hover:text-[#C5A467]">
                  Liveshow Schedule
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#F5F2EB]">
              Compliance &amp; Legal
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/legal/terms" className="transition-colors hover:text-[#C5A467]">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/legal/privacy" className="transition-colors hover:text-[#C5A467]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/legal/2257" className="transition-colors hover:text-[#C5A467]">
                  18 U.S.C. § 2257 Statement
                </Link>
              </li>
              <li>
                <Link href="/legal/dmca" className="transition-colors hover:text-[#C5A467]">
                  DMCA &amp; Copyright Policy
                </Link>
              </li>
              <li>
                <Link href="/legal/takedown" className="transition-colors hover:text-[#C5A467]">
                  Content Removal &amp; Takedown
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-[#73706B] md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.legalEntity}. All models and creators appearing on {SITE_CONFIG.name} are 18 years of age or older at the time of depiction.
          </p>
          <p className="shrink-0 text-[#C5A467]/80">18+ Age Assurance Enforced</p>
        </div>
      </div>
    </footer>
  );
}