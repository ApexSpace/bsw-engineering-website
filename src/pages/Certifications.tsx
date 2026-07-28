import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageBanner } from "@/components/PageBanner";
import { CTASection, CertificationsSection } from "@/components/BottomSections";
import { motion } from "framer-motion";

import { Variants } from "framer-motion";

const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};


const Certifications = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <PageBanner
          title="Certifications & Compliance"
          description="Our commitment to quality, safety, and industry standards."
          image="/assets/0fbe2976-ce91-4ed5-a7be-1a63a7da5968.png"
          breadcrumbs={[{ label: "Certifications" }]}
        />
        <div className="container py-16 md:py-24">
          <motion.div 
            className="max-w-3xl mx-auto text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase tracking-widest mb-6 text-foreground">
              Industry Standards
            </h2>
            <p className="text-lg text-muted-foreground">
              BSW Engineering maintains the highest levels of certification and compliance across all our operations. Our commitment to quality assurance ensures that every product and service we deliver meets or exceeds industry standards.
            </p>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {[
              {
                title: "ISO 9001:2015",
                desc: "Quality Management Systems certification ensuring consistent products and services that meet customer and regulatory requirements.",
                category: "Quality Assurance"
              },
              {
                title: "ASME U-Stamp",
                desc: "Certification for the design, fabrication, and assembly of pressure vessels in accordance with the ASME Boiler and Pressure Vessel Code.",
                category: "Engineering"
              },
              {
                title: "ISO 14001:2015",
                desc: "Environmental Management Systems certification demonstrating our commitment to minimizing our environmental footprint.",
                category: "Environmental"
              },
              {
                title: "ISO 45001:2018",
                desc: "Occupational Health and Safety Management Systems certification, prioritizing the safety of our workforce and clients.",
                category: "Safety"
              },
              {
                title: "AWS D1.1",
                desc: "Structural Welding Code certification for steel, ensuring the highest quality in our structural fabrication processes.",
                category: "Fabrication"
              },
              {
                title: "CE Marking",
                desc: "Compliance with European health, safety, and environmental protection standards for products sold within the EEA.",
                category: "Global Compliance"
              }
            ].map((cert, i) => (
              <motion.div key={i} variants={fadeUpVariant} className="bg-secondary/50 p-8 rounded-xl border border-border flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <span className="font-heading font-bold text-primary text-xl">CERT</span>
                </div>
                <div className="text-xs font-bold text-primary uppercase tracking-widest mb-2">{cert.category}</div>
                <h3 className="font-heading text-2xl font-bold uppercase tracking-widest text-foreground mb-3">{cert.title}</h3>
                <p className="text-muted-foreground">{cert.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
        
        <div className="bg-secondary border-y border-border py-16">
          <CertificationsSection />
        </div>
        
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Certifications;
