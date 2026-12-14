import { HeroEditorial } from "../components/HeroEditorial";
import { CreatorShowcase } from "../components/CreatorShowcase";
import { ZonesSection } from "../components/ZonesSection";
import { LiveshowSection } from "../components/LiveshowSection";
import { AudienceTabsSection } from "../components/AudienceTabsSection";
import { PayoutCalculator } from "../components/PayoutCalculator";
import { TestimonialsAndFaq } from "../components/TestimonialsAndFaq";
import { CreatorForm } from "../components/CreatorForm";

export default function HomePage() {
  return (
    <main>
      <HeroEditorial />
      <CreatorShowcase isSnippet />
      <ZonesSection isSnippet />
      <LiveshowSection isSnippet />
      <AudienceTabsSection />
      <PayoutCalculator />
      <TestimonialsAndFaq />
      <CreatorForm />
    </main>
  );
}