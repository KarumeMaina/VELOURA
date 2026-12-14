"use client";
import { useState } from "react";

const field = "mt-1 w-full rounded-lg border border-line bg-panel px-4 py-3 text-cream outline-none focus:border-gold";

export default function CreatorForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="mt-8 rounded-2xl border border-gold p-6">
        <p className="text-gold">Thanks! (Demo only: nothing was sent yet. We will connect this form to a real inbox later.)</p>
      </div>
    );
  }

  return (
    <form
      className="mt-8 space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <div>
        <label className="text-sm text-muted">Full name</label>
        <input required className={field} />
      </div>
      <div>
        <label className="text-sm text-muted">Email</label>
        <input required type="email" className={field} />
      </div>
      <div>
        <label className="text-sm text-muted">Country</label>
        <input required className={field} />
      </div>
      <div>
        <label className="text-sm text-muted">What kind of content do you create?</label>
        <textarea rows={3} className={field} />
      </div>
      <label className="flex items-start gap-3 text-sm text-muted">
        <input required type="checkbox" className="mt-1 accent-[#c9a96a]" />
        I confirm I am 18 or older and agree to identity verification.
      </label>
      <button type="submit" className="rounded-full bg-gold px-8 py-3 font-medium text-ink hover:opacity-90">
        Submit application
      </button>
    </form>
  );
}