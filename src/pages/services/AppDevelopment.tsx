import { PageBanner } from "@/components/PageBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CTASection } from "@/components/BottomSections";
import { CheckCircle2 } from "lucide-react";

const AppDevelopment = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <PageBanner 
          title="App Development" 
          description="Innovative and user-centric mobile applications for iOS and Android platforms."
          image="/assets/75171d25-64c2-41a3-aafc-fdc98f7b4044.png"
          breadcrumbs={[{ label: "Technology", href: "/technology" }, { label: "App Development" }]}
        />
        
        <section className="py-20">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-heading font-bold uppercase mb-6 text-left">Next-Gen Mobile Apps</h2>
                <div className="h-1 w-20 bg-primary mb-6"></div>
                <p className="text-muted-foreground mb-6 text-left">
                  Our Team Have Best App development Services. We build native and cross-platform mobile applications that provide seamless user experiences and robust functionality.
                </p>
                <ul className="space-y-4 mb-8">
                  {[
                    "iOS & Android Native Development",
                    "Cross-Platform Solutions (React Native/Flutter)",
                    "Enterprise Mobility Solutions",
                    "App Maintenance & Support"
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
                    src="/assets/75171d25-64c2-41a3-aafc-fdc98f7b4044.png"
                    alt="App Development" 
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

export default AppDevelopment;
