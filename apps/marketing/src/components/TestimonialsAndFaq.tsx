"use client";

import { useState } from "react";
import { ChevronDown, Quote } from "lucide-react";
import { SITE_CONFIG } from "../config";

const TESTIMONIALS = [
  {
    quote:
      "Moving my subscriber base over increased my monthly net payout immediately—and the editorial profile design matches my brand.",
    author: "Elena Vance",
    role: "Editorial Creator • 340+ Releases",
  },
  {
    quote:
      "Having 18+ KYC workflows, signed video streaming, and multi-tenant isolation built into the core saved our team six months of engineering.",
    author: "Marcus V.",
    role: "Pilot Network Operator • EU Region",
  },
];

const FAQS = [
  {
    q: "How does creator identity and 18+ verification work?",
    a: "All creators complete government-issued ID and liveness verification through an accredited third-party KYC provider prior to publishing. Co-performer consent records are logged per release in compliance with 18 U.S.C. § 2257.",
  },
  {
    q: "How are fan age-assurance laws handled?",
    a: "In jurisdictions requiring age assurance (such as the UK Online Safety Act and applicable US states), visitors complete a privacy-preserving age check before accessing adult feeds.",
  },
  {
    q: "Can agencies or entrepreneurs launch their own white-label site?",
    a: `Yes. ${SITE_CONFIG.name} operates on a multi-tenant architecture allowing vetted business operators (subject to KYB and sanctions screening) to run their own branded storefront with their own approved payment processor.`,
  },
  {
    q: "How quickly are creator earnings paid out?",
    a: `Earnings clear after a standard ${SITE_CONFIG.economics.payoutHoldDays}-day anti-fraud window and are disbursed automatically on a weekly schedule via bank transfer, M-Pesa, SEPA, or supported creator payout rails.`,
  },
];

export function TestimonialsAndFaq() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-white/10 bg-[#0D0D11] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 md:grid-cols-2">
          {TESTIMONIALS.map((item, idx) => (
            <div
              key={idx}
              className="space-y-5 rounded-3xl border border-white/10 bg-[#131318] p-8"
            >
              <Quote className="h-8 w-8 text-[#C5A467]/60" />
              <p className="font-serif text-2xl leading-relaxed text-[#F5F2EB]">
                “{item.quote}”
              </p>
              <div className="border-t border-white/10 pt-4">
                <p className="text-sm font-medium text-[#F5F2EB]">{item.author}</p>
                <p className="text-xs text-[#73706B]">{item.role}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-24 max-w-3xl">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C5A467]">
              Platform &amp; Compliance Clarity
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal text-[#F5F2EB]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#131318] px-6">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-serif text-xl text-[#F5F2EB]">{faq.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#C5A467] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-relaxed text-[#A19E98]">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}