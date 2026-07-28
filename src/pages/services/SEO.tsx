import { PageBanner } from "@/components/PageBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CTASection } from "@/components/BottomSections";
import { CheckCircle2 } from "lucide-react";

const SEO = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <PageBanner 
          title="S.E.O" 
          description="Data-driven search engine optimization to boost your visibility and organic traffic."
          image="/assets/7a352925-04e6-4951-9c29-bcf48c443029.png"
          breadcrumbs={[{ label: "Technology", href: "/technology" }, { label: "SEO" }]}
        />
        
        <section className="py-20">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-heading font-bold uppercase mb-6 text-left">Search Engine Dominance</h2>
                <div className="h-1 w-20 bg-primary mb-6"></div>
                <p className="text-muted-foreground mb-6 text-left">
                  Our Team Have Best S.E.O Services. We implement proven strategies to improve your search rankings, drive targeted traffic, and increase your online presence.
                </p>
                <ul className="space-y-4 mb-8">
                  {[
                    "On-Page & Off-Page Optimization",
                    "Keyword Research & Strategy",
                    "Technical SEO Audits",
                    "Local SEO & Link Building"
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
                    src="/assets/7a352925-04e6-4951-9c29-bcf48c443029.png"
                    alt="SEO Services" 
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

export default SEO;
