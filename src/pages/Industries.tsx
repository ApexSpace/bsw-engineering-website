import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageBanner } from "@/components/PageBanner";
import { IndustriesSection } from "@/components/IndustriesSection";
import { CTASection } from "@/components/BottomSections";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, staggerItem, lineReveal, viewport } from "@/lib/animations";

const highlights = [
  {
    title: "Heavy Industry Expertise",
    desc: "Decades of combined experience supporting mining, oil & gas, manufacturing, and infrastructure projects.",
  },
  {
    title: "Integrated Delivery",
    desc: "Mechanical engineering, fabrication, and digital technology under one accountable delivery model.",
  },
  {
    title: "Compliance Ready",
    desc: "Solutions aligned with ISO, ASME, and industry-specific safety and quality requirements.",
  },
];

export default function Industries() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <PageBanner
          title={<>Industries We <span className="text-primary">Serve</span></>}
          description="BSW Engineering delivers tailored products and digital solutions across the industrial sectors that keep economies moving."
          image="/assets/53743fca-0a8d-45a1-933d-a6ac9a1ca806.png"
          breadcrumbs={[{ label: "Industries" }]}
        />

        <section className="py-20 bg-background">
          <div className="container">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              variants={fadeUp}
              className="max-w-3xl mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold uppercase tracking-tight mb-4">
                Sector Focus
              </h2>
              <motion.div variants={lineReveal} className="h-1 w-20 bg-primary mb-6" />
              <p className="text-muted-foreground text-lg">
                From plant upgrades to digital transformation, we help operators improve reliability, throughput, and safety.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {highlights.map((item) => (
                <motion.div
                  key={item.title}
                  variants={staggerItem}
                  className="p-8 bg-secondary rounded-xl border border-border"
                >
                  <h3 className="text-xl font-heading font-bold uppercase mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <IndustriesSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
