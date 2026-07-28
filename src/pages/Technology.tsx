import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageBanner } from "@/components/PageBanner";
import { CTASection } from "@/components/BottomSections";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, staggerItem, lineReveal, viewport } from "@/lib/animations";
import { Code, ShieldCheck, PenTool, Search, Palette, Smartphone, ArrowRight } from "lucide-react";

const services = [
  {
    title: "Web Development",
    desc: "Custom, responsive web applications tailored to industrial and enterprise workflows.",
    href: "/technology/web-development",
    icon: Code,
  },
  {
    title: "Software Quality Insure",
    desc: "Rigorous testing and QA processes that keep mission-critical software reliable.",
    href: "/technology/software-qa",
    icon: ShieldCheck,
  },
  {
    title: "Content Writing",
    desc: "Technical and marketing content that communicates complex solutions clearly.",
    href: "/technology/content-writing",
    icon: PenTool,
  },
  {
    title: "S.E.O",
    desc: "Data-driven search optimization to improve visibility and inbound demand.",
    href: "/technology/seo",
    icon: Search,
  },
  {
    title: "Graphic Designing",
    desc: "Brand and product visuals that strengthen industrial and technology identities.",
    href: "/technology/graphic-designing",
    icon: Palette,
  },
  {
    title: "App Development",
    desc: "Native and cross-platform mobile apps for operations, monitoring, and customer engagement.",
    href: "/technology/app-development",
    icon: Smartphone,
  },
];

export default function Technology() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <PageBanner
          title={<>Technology <span className="text-primary">Division</span></>}
          description="Digital solutions that modernize industrial operations — from custom software and web platforms to QA, SEO, and mobile applications."
          image="/assets/6536f23d-376a-4258-97be-dcfac5bd88e4.png"
          breadcrumbs={[{ label: "Technology Division" }]}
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
                Technology Services
              </h2>
              <motion.div variants={lineReveal} className="h-1 w-20 bg-primary mb-6" />
              <p className="text-muted-foreground text-lg">
                Our technology division pairs engineering domain knowledge with modern digital delivery to help manufacturers, contractors, and industrial brands operate smarter.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {services.map((service) => (
                <motion.div
                  key={service.href}
                  variants={staggerItem}
                  className="bg-secondary p-8 rounded-xl border border-border flex flex-col"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold uppercase tracking-tight mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-8 flex-1">{service.desc}</p>
                  <Button asChild variant="outline" className="w-fit font-heading uppercase tracking-wide">
                    <Link to={service.href}>
                      Learn More <ArrowRight className="ml-2 h-4 w-4" />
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
