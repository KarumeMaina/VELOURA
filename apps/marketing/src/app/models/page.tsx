import { CreatorShowcase } from "../../components/CreatorShowcase";

interface ModelsPageProps {
  searchParams: Promise<{ zone?: string; category?: string }>;
}

export default async function ModelsPage({ searchParams }: ModelsPageProps) {
  const params = await searchParams;
  return (
    <main className="min-h-screen">
      <CreatorShowcase
        isSnippet={false}
        initialZone={params.zone ?? "All Zones"}
        initialCategory={params.category ?? "All Categories"}
      />
    </main>
  );
}