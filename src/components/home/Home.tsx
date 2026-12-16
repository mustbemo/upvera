"use client";

import { HeroSection } from "./HeroSection";
import { LivePreviewMockup } from "./LivePreviewMockup";
import { HowItWorks } from "./HowItWorks";
import { FeatureGrid } from "./FeatureGrid";

export function Home() {
  return (
    <main className="apple-surface w-full overflow-x-clip bg-white text-[#1D1D1F]">
      <HeroSection />
      <LivePreviewMockup />
      <HowItWorks />
      <FeatureGrid />
    </main>
  );
}

export default Home;
