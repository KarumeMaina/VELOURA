"use client";

import { useState } from "react";
import { SITE_CONFIG } from "../config";

export function CreatorForm() {
  const [role, setRole] = useState<"creator" | "operator">("creator");
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="apply" className="border-t border-white/10 py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C5A467]">
            Onboarding &amp; Verification
          </p>
          <h2 className="mt-2 font-serif text-4xl font-normal text-[#F5F2EB]">
            Apply for Creator or Operator Access
          </h2>
          <p className="mt-3 text-sm text-[#A19E98]">
            Every creator undergoes mandatory 18+ government ID KYC prior to publishing. Platform operators undergo KYB and sanctions screening.
          </p>
        </div>

        <div className="mt-12 rounded-3xl border border-white/10 bg-[#131318] p-6 sm:p-10">
          <div className="mb-8 grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-[#0B0B0E] p-1.5">
            <button
              type="button"
              onClick={() => {
                setRole("creator");
                setSubmitted(false);
              }}
              className={`rounded-xl py-2.5 text-xs font-semibold uppercase tracking-wider transition-all ${
                role === "creator"
                  ? "bg-[#C5A467] text-[#0B0B0E]"
                  : "text-[#A19E98] hover:text-[#F5F2EB]"
              }`}
            >
              Independent Creator
            </button>
            <button
              type="button"
              onClick={() => {
                setRole("operator");
                setSubmitted(false);
              }}
              className={`rounded-xl py-2.5 text-xs font-semibold uppercase tracking-wider transition-all ${
                role === "operator"
                  ? "bg-[#C5A467] text-[#0B0B0E]"
                  : "text-[#A19E98] hover:text-[#F5F2EB]"
              }`}
            >
              White-Label SaaS Brand
            </button>
          </div>

          {submitted ? (
            <div className="space-y-4 py-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#C5A467]/20 text-xl text-[#C5A467]">
                ✓
              </div>
              <h3 className="font-serif text-2xl text-[#F5F2EB]">
                Application Received
              </h3>
              <p className="mx-auto max-w-md text-sm text-[#A19E98]">
                {role === "creator"
                  ? `Thank you, ${name}. Our creator onboarding team will send your private 18+ KYC & Studio invitation link to ${email}.`
                  : `Thank you, ${name}. Our enterprise SaaS team will reach out to ${email} to initiate KYB verification and pilot tenant provisioning.`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setEmail("");
                }}
                className="mt-2 rounded-full border border-white/20 px-5 py-2 text-xs text-[#F5F2EB] hover:border-[#C5A467] hover:text-[#C5A467]"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A19E98]">
                    {role === "creator"
                      ? "Creator / Stage Name"
                      : "Company / Brand Name"}
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={
                      role === "creator"
                        ? "e.g. Elena Vance"
                        : "e.g. Lumiere Media Ltd."
                    }
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#0B0B0E] px-4 py-3 text-sm text-[#F5F2EB] placeholder-[#52504C] focus:border-[#C5A467] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A19E98]">
                    Contact Email
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#0B0B0E] px-4 py-3 text-sm text-[#F5F2EB] placeholder-[#52504C] focus:border-[#C5A467] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A19E98]">
                    {role === "creator"
                      ? "Primary Social Handle (X / IG)"
                      : "Target Custom Domain"}
                  </label>
                  <input
                    required
                    type="text"
                    placeholder={
                      role === "creator" ? "@yourhandle" : "e.g. lumiereclub.com"
                    }
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#0B0B0E] px-4 py-3 text-sm text-[#F5F2EB] placeholder-[#52504C] focus:border-[#C5A467] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A19E98]">
                    {role === "creator"
                      ? "Primary Content Niche"
                      : "Target Operating Region"}
                  </label>
                  <select className="mt-2 w-full rounded-xl border border-white/15 bg-[#0B0B0E] px-4 py-3 text-sm text-[#F5F2EB] focus:border-[#C5A467] focus:outline-none">
                    {role === "creator" ? (
                      <>
                        <option>Editorial &amp; Glamour</option>
                        <option>Boudoir &amp; Fine Art</option>
                        <option>Cosplay &amp; Fantasy</option>
                        <option>Lifestyle &amp; Travel</option>
                        <option>Fitness &amp; Wellness</option>
                      </>
                    ) : (
                      <>
                        <option>East Africa (Kenya / Regional)</option>
                        <option>United Kingdom &amp; Europe (EEA)</option>
                        <option>North America (US / Canada)</option>
                        <option>Global / Multi-Region</option>
                      </>
                    )}
                  </select>
                </div>
              </div>

              <label className="flex cursor-pointer items-start gap-3 text-xs text-[#A19E98]">
                <input required type="checkbox" className="mt-0.5 accent-[#C5A467]" />
                <span>
                  {role === "creator"
                    ? `I confirm that I am at least 18 years old, hold legal rights to all content I intend to publish on ${SITE_CONFIG.name}, and agree to complete identity verification (18 U.S.C. § 2257 compliance) prior to monetization.`
                    : "I represent a registered legal entity and agree to undergo Know Your Business (KYB) verification, sanctions screening, and maintain an approved high-risk merchant account."}
                </span>
              </label>

              <button
                type="submit"
                className="w-full rounded-full bg-[#C5A467] py-4 text-xs font-semibold uppercase tracking-widest text-[#0B0B0E] transition-colors hover:bg-[#D9BA7E]"
              >
                {role === "creator"
                  ? "Submit Creator Application"
                  : "Request SaaS Operator Onboarding"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}