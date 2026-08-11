"use client";

import { HeroSection } from "./HeroSection";
import { LivePreviewMockup } from "./LivePreviewMockup";
import { HowItWorks } from "./HowItWorks";
import { FeatureGrid } from "./FeatureGrid";

export function Home() {
  return (
    <main className="w-full overflow-hidden bg-white text-[#0E0F0C]">
      <HeroSection />
      <LivePreviewMockup />
      <HowItWorks />
      <FeatureGrid />
    </main>
  );
}

export default Home;
