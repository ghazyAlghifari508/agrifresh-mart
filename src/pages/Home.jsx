import HeroSection from "@/components/home/HeroSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import BenefitsSection from "@/components/home/BenefitsSection";
import StatsSection from "@/components/home/StatsSection";
import TestimonialSection from "@/components/home/TestimonialSection";
import CtaSection from "@/components/home/CtaSection";
import FaqSection from "@/components/home/FaqSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col bg-background text-foreground font-sans min-h-screen">
      <HeroSection />
      <FeaturesSection />
      <BenefitsSection />
      <StatsSection />
      <TestimonialSection />
      <CtaSection />
      <FaqSection />
      
      <Footer />
    </div>
  );
}
