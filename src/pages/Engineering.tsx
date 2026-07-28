import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { IndustriesSection } from "@/components/IndustriesSection";
import { Wrench, CheckCircle2 } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { CTASection } from "@/components/BottomSections";
import { motion } from "framer-motion";
import { fadeUp, fadeIn, staggerContainer, staggerItem, lineReveal, viewport } from "@/lib/animations";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ProductShowcase3D } from "@/components/ProductShowcase3D";

gsap.registerPlugin(ScrollTrigger);


export default function Engineering() {
  const capabilitiesRef = useRef<HTMLElement>(null);
  const capabilitiesLeftRef = useRef<HTMLDivElement>(null);
  const capabilitiesRightRef = useRef<HTMLDivElement>(null);
  const capabilitiesImageRef = useRef<HTMLImageElement>(null);

  useGSAP(() => {
    if (!capabilitiesRef.current || !capabilitiesLeftRef.current || !capabilitiesRightRef.current || !capabilitiesImageRef.current) return;
    
    // Pin the left column while the right column scrolls
    ScrollTrigger.create({
      trigger: capabilitiesRef.current,
      start: "top 20%",
      end: "bottom bottom",
      pin: capabilitiesLeftRef.current,
      pinSpacing: false,
    });

    // Image parallax
    gsap.fromTo(
      capabilitiesImageRef.current,
      { yPercent: -15, scale: 1.1 },
      {
        yPercent: 15,
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: capabilitiesRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );
  }, { scope: capabilitiesRef });
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <PageBanner
          title={<>Engineering <span className="text-primary">Division</span></>}
          description="Delivering enterprise-grade mechanical engineering, precision fabrication, and heavy machinery solutions designed to scale with your most demanding industrial requirements."
          image="/assets/4aeb43fd-ecd9-44ad-8299-7d8be70d59a6.png"
          breadcrumbs={[{ label: "Engineering Division" }]}
        />

        {/* 3D Interactive Product Showcase */}
        <ProductShowcase3D />

        {/* Engineering Services Section */}
        <section className="py-24 bg-secondary">
          <div className="container">
            <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={fadeUp} className="max-w-3xl mb-16">
              <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-4">Engineering Services</h2>
              <motion.div variants={lineReveal} className="h-1 w-20 bg-primary mb-6" />
              <p className="text-muted-foreground text-lg">
                End-to-end engineering services from initial design and prototyping to full-scale manufacturing and on-site installation.
              </p>
            </motion.div>

            <motion.div
              initial="hidden" whileInView="visible" viewport={viewport}
              variants={staggerContainer}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              {[
                { title: "Custom Fabrication", desc: "Precision cutting, forming, and welding of complex metal structures to exact client specifications." },
                { title: "CNC Machining", desc: "High-tolerance milling and turning for critical components requiring absolute precision." },
                { title: "On-Site Installation", desc: "Expert deployment and assembly of heavy equipment by our certified field engineering teams." }
              ].map((service, i) => (
                <motion.div key={i} variants={staggerItem} className="bg-background p-8 rounded-xl border border-border relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Wrench className="h-24 w-24" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold uppercase tracking-tight mb-4 relative z-10">{service.title}</h3>
                  <p className="text-muted-foreground relative z-10">{service.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Industries Served */}
        <IndustriesSection />

        {/* Technical Capabilities - GSAP Sticky Scroll */}
        <section ref={capabilitiesRef} className="py-24 bg-background relative z-10">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start relative min-h-[80vh]">
              <div ref={capabilitiesLeftRef} className="space-y-8 flex flex-col justify-center lg:h-[70vh]">
                <div>
                  <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-6">Technical Capabilities</h2>
                  <div className="h-1 w-20 bg-primary mb-8" />
                  <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                    Our state-of-the-art manufacturing facility is equipped to handle projects of immense scale and complexity. We maintain strict quality control standards throughout the entire production lifecycle.
                  </p>
                  <ul className="space-y-4">
                    {[
                      "50,000 sq ft climate-controlled manufacturing space",
                      "50-ton overhead lifting capacity",
                      "Advanced welding (TIG, MIG, SAW, FCAW)",
                      "In-house non-destructive testing (NDT)",
                      "ISO 9001:2015 Certified Quality Management"
                    ].map((cap, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="h-6 w-6 text-primary shrink-0" />
                        <span className="font-medium text-foreground">{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div ref={capabilitiesRightRef} className="relative h-[60vh] lg:h-[120vh] w-full pt-10 lg:pt-0">
                <div className="sticky top-24 w-full h-[60vh] lg:h-[70vh] rounded-2xl overflow-hidden relative z-10 border border-border/50 shadow-2xl">
                  <img 
                    ref={capabilitiesImageRef}
                    src="/assets/4aeb43fd-ecd9-44ad-8299-7d8be70d59a6.png" 
                    alt="Engineering Capabilities" 
                    className="absolute inset-0 w-full h-[130%] object-cover -top-[15%]"
                  />
                  <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Brands / Partners */}
        <motion.section
          initial="hidden" whileInView="visible" viewport={viewport}
          variants={fadeIn}
          className="py-16 bg-secondary border-y border-border"
        >
          <div className="container">
            <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-8 text-center">Trusted by Industry Leaders</h3>
            <motion.div
              initial="hidden" whileInView="visible" viewport={viewport}
              variants={staggerContainer}
              className="flex flex-wrap items-center justify-center gap-12 md:gap-24 opacity-60"
            >
              {["SteelCorp", "AeroDynamics", "GlobalMining", "PetroChem", "BuildMax"].map((brand, i) => (
                <motion.div key={i} variants={staggerItem} className="text-2xl font-heading font-bold tracking-widest uppercase">
                  {brand}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>

        <CTASection />
      </main>

      <Footer />
    </div>
  );
}
