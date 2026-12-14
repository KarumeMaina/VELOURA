import { brand, showcase } from "@/config";
import PayoutCalculator from "@/components/PayoutCalculator";
import CreatorForm from "@/components/CreatorForm";

const reasons = [
  { title: "Fair revenue share", text: `Creators keep ${brand.creatorShare}% of their earnings.` },
  { title: "Fast, transparent payouts", text: "Clear statements and predictable payout schedules." },
  { title: "Your brand, your fans", text: "Build a direct relationship with your audience." },
  { title: "Safety first", text: "Verified creators, moderation, and fast takedown handling." },
];

export default function Home() {
  return (
    <main>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="font-display text-2xl tracking-[0.2em] text-gold">{brand.name}</span>
        <nav className="hidden gap-8 text-sm text-muted md:flex">
          <a href="#creators" className="hover:text-cream">Creators</a>
          <a href="#why" className="hover:text-cream">Why {brand.name}</a>
          <a href="#calculator" className="hover:text-cream">Earnings</a>
          <a href="#apply" className="hover:text-cream">Apply</a>
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-24 text-center">
        <h1 className="font-display text-4xl leading-tight sm:text-5xl md:text-7xl">
          Where independent creators <span className="text-gold">own their audience</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">{brand.tagline}</p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a href="#creators" className="rounded-full bg-gold px-8 py-3 font-medium text-ink hover:opacity-90">
            Explore Creators
          </a>
          <a href="#apply" className="rounded-full border border-gold px-8 py-3 text-gold hover:bg-gold hover:text-ink">
            Apply as a Creator
          </a>
        </div>
      </section>

      <section id="creators" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-display text-3xl">Featured creators</h2>
        <p className="mt-2 text-sm text-muted">Sample profiles for design purposes.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {showcase.map((c) => (
            <div key={c.name} className="rounded-2xl border border-line bg-panel p-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-ink font-display text-2xl text-gold ring-1 ring-gold">
                {c.name[0]}
              </div>
              <h3 className="mt-4 text-lg">{c.name}</h3>
              <p className="text-sm text-muted">{c.niche}</p>
              <p className="mt-3 text-sm text-gold">{c.subs} subscribers</p>
            </div>
          ))}
        </div>
      </section>

      <section id="why" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-display text-3xl">Why creators choose {brand.name}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {reasons.map((r) => (
            <div key={r.title} className="rounded-2xl border border-line p-6">
              <h3 className="text-lg text-gold">{r.title}</h3>
              <p className="mt-2 text-muted">{r.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="calculator" className="mx-auto max-w-3xl px-6 py-16">
        <h2 className="font-display text-3xl">Estimate your earnings</h2>
        <PayoutCalculator />
      </section>

      <section id="apply" className="mx-auto max-w-2xl px-6 py-16">
        <h2 className="font-display text-3xl">Become a creator</h2>
        <p className="mt-2 text-muted">Tell us about yourself. Every creator is identity- and age-verified before going live.</p>
        <CreatorForm />
      </section>
    </main>
  );
}