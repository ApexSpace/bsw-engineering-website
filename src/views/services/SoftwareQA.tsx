import { PageBanner } from "@/components/PageBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CTASection } from "@/components/BottomSections";
import { CheckCircle2 } from "lucide-react";

const SoftwareQA = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <PageBanner 
          title="Software Quality Insure" 
          description="Rigorous testing and quality assurance to guarantee flawless software performance."
          image="/assets/6e237f0f-9968-4c51-971e-2967c7b4491d.png"
          breadcrumbs={[{ label: "Technology", href: "/technology" }, { label: "Software QA" }]}
        />
        
        <section className="py-20">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-heading font-bold uppercase mb-6 text-left">Ensure Flawless Execution</h2>
                <div className="h-1 w-20 bg-primary mb-6"></div>
                <p className="text-muted-foreground mb-6 text-left">
                  Our Team Have Best Software Quality Assurance Services. We implement comprehensive testing strategies to identify bugs early, ensuring your software is secure, reliable, and user-friendly.
                </p>
                <ul className="space-y-4 mb-8">
                  {[
                    "Automated & Manual Testing",
                    "Performance & Load Testing",
                    "Security & Vulnerability Assessments",
                    "Usability & UX Testing"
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
                    src="/assets/6e237f0f-9968-4c51-971e-2967c7b4491d.png"
                    alt="Software QA" 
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

export default SoftwareQA;
