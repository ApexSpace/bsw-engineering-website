import { PageBanner } from "@/components/PageBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CTASection } from "@/components/BottomSections";
import { CheckCircle2, Code } from "lucide-react";

const WebDevelopment = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <PageBanner 
          title="Web Development" 
          description="Custom, responsive, and high-performance web applications tailored to your business needs."
          image="/assets/6536f23d-376a-4258-97be-dcfac5bd88e4.png"
          breadcrumbs={[{ label: "Technology", href: "/technology" }, { label: "Web Development" }]}
        />
        
        <section className="py-20">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-heading font-bold uppercase mb-6 text-left">Modern Web Solutions</h2>
                <div className="h-1 w-20 bg-primary mb-6"></div>
                <p className="text-muted-foreground mb-6 text-left">
                  Our Team Have Best Web development Services. We build scalable, secure, and intuitive web applications that drive business growth and enhance user engagement.
                </p>
                <ul className="space-y-4 mb-8">
                  {[
                    "Custom Website Design & Development",
                    "E-Commerce Solutions",
                    "Progressive Web Apps (PWAs)",
                    "CMS Integration & Migration"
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
                    src="/assets/6536f23d-376a-4258-97be-dcfac5bd88e4.png"
                    alt="Web Development" 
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

export default WebDevelopment;
