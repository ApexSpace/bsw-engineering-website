import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { OverviewSection } from "@/components/OverviewSection";
import { DivisionsSection } from "@/components/DivisionsSection";
import { IndustriesSection } from "@/components/IndustriesSection";
import { ProductsServicesSection } from "@/components/ProductsServicesSection";
import { Footer } from "@/components/Footer";
import { WhyChooseSection, CertificationsSection, TestimonialsSection, CTASection } from "@/components/BottomSections";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <Header />
      <main>
        <HeroSection />
        <OverviewSection />
        <DivisionsSection />
        <IndustriesSection />
        <ProductsServicesSection />
        <WhyChooseSection />
        <CertificationsSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
