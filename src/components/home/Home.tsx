"use client";

import HeroSection from "./HeroSection";
import LivePreviewMockup from "./LivePreviewMockup";
import HowItWorks from "./HowItWorks";
import FeatureGrid from "./FeatureGrid";

export default function Home() {
  return (
    <main className="w-full overflow-hidden bg-[#F4F7F2] text-[#163300]">
      <HeroSection />
      <LivePreviewMockup />
      <HowItWorks />
      <FeatureGrid />
    </main>
  );
}
