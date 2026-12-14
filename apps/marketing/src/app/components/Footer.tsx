import Link from "next/link";
import { brand } from "@/config";

const links = [
  ["terms", "Terms of Service"],
  ["privacy", "Privacy Policy"],
  ["dmca", "DMCA Policy"],
  ["2257", "18 U.S.C. 2257 Statement"],
  ["removal", "Content Removal"],
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-line px-6 py-10 text-sm text-muted">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map(([slug, label]) => (
            <Link key={slug} href={`/legal/${slug}`} className="hover:text-cream">{label}</Link>
          ))}
        </div>
        <p>You must be 18 or older to use this service. {brand.name} has a zero-tolerance policy toward illegal content.</p>
        <p>© {new Date().getFullYear()} {brand.name}. Contact: {brand.contactEmail}</p>
      </div>
    </footer>
  );
}