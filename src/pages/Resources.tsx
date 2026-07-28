import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageBanner } from "@/components/PageBanner";
import { CTASection } from "@/components/BottomSections";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, staggerItem, lineReveal, viewport } from "@/lib/animations";
import { FileText, BookOpen, Shield, ArrowRight } from "lucide-react";

const resources = [
  {
    icon: FileText,
    title: "Technical Capability Overview",
    desc: "A high-level look at our fabrication, machining, and field installation capabilities.",
    href: "/engineering",
  },
  {
    icon: BookOpen,
    title: "Case Study Library",
    desc: "Real project outcomes across engineering upgrades and industrial digital programs.",
    href: "/case-studies",
  },
  {
    icon: Shield,
    title: "Certifications & Compliance",
    desc: "Quality and safety standards that guide how we design, fabricate, and deliver.",
    href: "/certifications",
  },
];

export default function Resources() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <PageBanner
          title={<>Knowledge <span className="text-primary">Resources</span></>}
          description="Explore capability summaries, project insights, and compliance information to help you evaluate BSW for your next industrial initiative."
          image="/assets/0fbe2976-ce91-4ed5-a7be-1a63a7da5968.png"
          breadcrumbs={[{ label: "Resources" }]}
        />

        <section className="py-24 bg-background">
          <div className="container">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              variants={fadeUp}
              className="max-w-3xl mb-16"
            >
              <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-4">
                Featured Resources
              </h2>
              <motion.div variants={lineReveal} className="h-1 w-20 bg-primary mb-6" />
              <p className="text-muted-foreground text-lg">
                Start with these pages for a clear view of our delivery approach, proven results, and quality framework.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {resources.map((resource) => (
                <motion.div
                  key={resource.title}
                  variants={staggerItem}
                  className="bg-secondary p-8 rounded-xl border border-border flex flex-col"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                    <resource.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold uppercase tracking-tight mb-3">
                    {resource.title}
                  </h3>
                  <p className="text-muted-foreground mb-8 flex-1">{resource.desc}</p>
                  <Button asChild variant="outline" className="w-fit font-heading uppercase tracking-wide">
                    <Link to={resource.href}>
                      View Resource <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
