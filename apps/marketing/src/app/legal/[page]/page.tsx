import { notFound } from "next/navigation";

const pages: Record<string, string> = {
  terms: "Terms of Service",
  privacy: "Privacy Policy",
  dmca: "DMCA Policy",
  "2257": "18 U.S.C. 2257 Statement",
  removal: "Content Removal",
};

export function generateStaticParams() {
  return Object.keys(pages).map((page) => ({ page }));
}

export default async function LegalPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const title = pages[page];
  if (!title) notFound();

  return (
    <main className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="font-display text-4xl">{title}</h1>
      <p className="mt-6 text-muted">
        PLACEHOLDER: this page must be written or reviewed by a qualified lawyer before launch.
        Payment processors and hosting providers will check that it exists and is accurate.
      </p>
    </main>
  );
}