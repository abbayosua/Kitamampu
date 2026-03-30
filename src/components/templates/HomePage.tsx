"use client";

import Header from "@/components/organisms/Header";
import HeroSection from "@/components/organisms/HeroSection";
import CategorySection from "@/components/organisms/CategorySection";
import UrgentCampaignSection from "@/components/organisms/UrgentCampaignSection";
import TrendingCampaignSection from "@/components/organisms/TrendingCampaignSection";
import HowItWorksSection from "@/components/organisms/HowItWorksSection";
import ZakatSection from "@/components/organisms/ZakatSection";
import FeatureSection from "@/components/organisms/FeatureSection";
import ImpactSection from "@/components/organisms/ImpactSection";
import Footer from "@/components/organisms/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <HeroSection />
        <CategorySection />
        <UrgentCampaignSection />
        <TrendingCampaignSection />
        <HowItWorksSection />
        <ZakatSection />
        <FeatureSection />
        <ImpactSection />
      </main>

      <Footer />
    </div>
  );
}
