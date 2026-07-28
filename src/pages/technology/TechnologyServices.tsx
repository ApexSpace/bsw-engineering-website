import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Cpu, MonitorSmartphone, Wifi, BarChart3, ArrowRight } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { CTASection } from "@/components/BottomSections";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, staggerItem, lineReveal, viewport } from "@/lib/animations";

export default function TechnologyServices() {
  const services = [
    {
      title: "Web Development",
      description: "Custom, responsive, and high-performance web applications tailored to your business needs.",
      icon: Cpu,
      href: "/technology/web-development"
    },
    {
      title: "Software Quality Insure",
      description: "Rigorous testing and quality assurance to guarantee flawless software performance.",
      icon: MonitorSmartphone,
      href: "/technology/software-qa"
    },
    {
      title: "Content Writing",
      description: "Compelling, SEO-optimized content that engages your audience and drives conversions.",
      icon: Wifi,
      href: "/technology/content-writing"
    },
    {
      title: "S.E.O",
      description: "Data-driven search engine optimization to boost your visibility and organic traffic.",
      icon: BarChart3,
      href: "/technology/seo"
    },
    {
      title: "Graphic Designing",
      description: "Creative and impactful visual designs that elevate your brand identity.",
      icon: Cpu,
      href: "/technology/graphic-designing"
    },
    {
      title: "App Development",
      description: "Innovative and user-centric mobile applications for iOS and Android platforms.",
      icon: MonitorSmartphone,
      href: "/technology/app-development"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <PageBanner
        title={<>Technology <br /><span className="text-primary">Services</span></>}
        description="Specialized digital services designed to modernize industrial operations, enhance efficiency, and drive data-driven decision making through dedicated technological expertise."
        image="/assets/fdd0fae9-6bc0-47c6-84e4-45da41974850.png"
        breadcrumbs={[
          { label: "Technology", href: "/technology" },
          { label: "Technology Services" }
        ]}
      />

      {/* Services Grid */}
      <section className="py-24 bg-background">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={fadeUp} className="mb-12">
            <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-4">All Services</h2>
            <motion.div variants={lineReveal} className="h-1 w-20 bg-primary" />
          </motion.div>
          <motion.div
            initial="hidden" whileInView="visible" viewport={viewport}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {services.map((service, i) => (
              <motion.div key={i} variants={staggerItem} className="bg-secondary p-8 rounded-xl border border-border group hover:border-primary/50 transition-colors flex flex-col">
                <div className="w-14 h-14 bg-background rounded-lg flex items-center justify-center border border-border mb-6 group-hover:bg-primary/10 transition-colors">
                  <service.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-heading font-bold uppercase tracking-tight mb-4">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-8 flex-grow">{service.description}</p>
                <Link to={service.href}>
                  <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all uppercase font-heading tracking-widest">
                    Explore Service <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />

      <Footer />
    </div>
  );
}
