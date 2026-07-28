import { PageBanner } from "@/components/PageBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CTASection } from "@/components/BottomSections";
import { CheckCircle2 } from "lucide-react";

const GraphicDesigning = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <PageBanner 
          title="Graphic Designing" 
          description="Creative and impactful visual designs that elevate your brand identity."
          image="/assets/d3ddbd14-ee3a-4c2c-b9c8-d8f1e3e8e53d.png"
          breadcrumbs={[{ label: "Technology", href: "/technology" }, { label: "Graphic Designing" }]}
        />
        
        <section className="py-20">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-heading font-bold uppercase mb-6 text-left">Visual Brand Excellence</h2>
                <div className="h-1 w-20 bg-primary mb-6"></div>
                <p className="text-muted-foreground mb-6 text-left">
                  Our Team Have Best Graphic Designing Services. We create stunning visuals that communicate your message effectively and leave a lasting impression on your audience.
                </p>
                <ul className="space-y-4 mb-8">
                  {[
                    "Brand Identity & Logo Design",
                    "UI/UX Design for Web & Mobile",
                    "Marketing Collateral & Brochures",
                    "Social Media Graphics & Illustrations"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <div className="aspect-video rounded-xl overflow-hidden border border-border/50">
                  <img 
                    src="/assets/d3ddbd14-ee3a-4c2c-b9c8-d8f1e3e8e53d.png"
                    alt="Graphic Designing" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default GraphicDesigning;
