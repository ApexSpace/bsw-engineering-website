"use client";

import { Shield, FileText, Truck, FileCheck, Headphones, RotateCcw } from "lucide-react";
import { Button } from "./ui/button";
import Link from "next/link";
import { motion, Variants } from "framer-motion";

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


export function WhyChooseSection() {
  const guarantees = [
    { icon: <Shield className="h-8 w-8" />, title: "Quality Assurance" },
    { icon: <FileText className="h-8 w-8" />, title: "All Disciplines" },
    { icon: <Truck className="h-8 w-8" />, title: "Timely Delivery" },
    { icon: <FileCheck className="h-8 w-8" />, title: "100% Original" },
    { icon: <Headphones className="h-8 w-8" />, title: "24/7 Support" },
    { icon: <RotateCcw className="h-8 w-8" />, title: "Free Revisions" },
  ];

  return (
    <section className="py-24 bg-muted/30 relative overflow-hidden">
      <motion.div 
        className="container relative z-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.div variants={fadeUpVariant} className="text-center mb-16 flex flex-col items-center">
          <h2 className="text-3xl md:text-5xl font-heading font-bold uppercase tracking-tight mb-4">
            WE GUARANTEE
          </h2>
        </motion.div>

        <motion.div variants={staggerContainer} className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {guarantees.map((item, i) => (
            <motion.div 
              key={i} 
              variants={fadeUpVariant}
              whileHover={{ y: -5 }}
              className="group flex flex-col items-center justify-center p-8 bg-card rounded-xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
            >
              <motion.div 
                className="text-muted-foreground group-hover:text-primary transition-colors mb-4"
                whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                transition={{ duration: 0.5 }}
              >
                {item.icon}
              </motion.div>
              <h3 className="font-heading font-semibold text-lg uppercase text-center tracking-wide whitespace-pre-line leading-tight">
                {item.title}
              </h3>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-16 bg-card border-y border-border overflow-hidden">
      <motion.div 
        className="container text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUpVariant}
      >
        <h3 className="font-heading text-2xl font-bold uppercase text-muted-foreground mb-10 tracking-widest inline-block">
          Certifications & Partners
        </h3>
        <motion.div 
          className="flex flex-wrap items-center justify-center gap-12 md:gap-24 opacity-70 hover:opacity-100 transition-all duration-500"
          variants={staggerContainer}
        >
          {["ISO 9001", "ASME", "CE CERTIFIED", "SIEMENS", "ROCKWELL"].map((cert, i) => (
            <motion.div key={i} variants={fadeUpVariant} className="font-heading text-3xl font-bold">
              {cert}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <motion.div 
            className="lg:col-span-1 space-y-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold uppercase tracking-tight">
              Client <br /><span className="text-primary">Testimonials</span>
            </h2>
            <div className="h-1 w-20 bg-primary"></div>
            <p className="text-muted-foreground font-sans">
              Hear what industry leaders say about our engineering and technology solutions.
            </p>
          </motion.div>
          
          <motion.div 
            className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeUpVariant} className="p-5 md:p-8 bg-secondary rounded-xl border border-border">
              <div className="flex text-primary mb-4">
                {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
              </div>
              <p className="italic text-muted-foreground mb-6">
                "BSW has completed the work on schedule and within budget. BSW’s work has been above average, and they have worked well within the construction team and in crisis situations."
              </p>
              <div>
                <p className="font-heading font-bold uppercase">Descon</p>
                <p className="text-sm text-muted-foreground">Engineering Consultancy</p>
              </div>
            </motion.div>
            <motion.div variants={fadeUpVariant} className="p-5 md:p-8 bg-secondary rounded-xl border border-border">
              <div className="flex text-primary mb-4">
                {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
              </div>
              <p className="italic text-muted-foreground mb-6">
                "We find BSW Engineering staff to be approachable, courteous and extremely knowledgeable in their field of expertise, with a dedicated focus on timely communication..."
              </p>
              <div>
                <p className="font-heading font-bold uppercase">Steve Henderson</p>
                <p className="text-sm text-muted-foreground">Electrical supervisor</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary z-0">
        <div className="absolute inset-0 bg-[url('/assets/16e6ebd8-2ebd-4cb8-9f58-2cf9ff8676ac.png')] mix-blend-overlay opacity-20 object-cover"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
      </div>
      
      <motion.div 
        className="container relative z-10 max-w-4xl text-white text-center flex flex-col items-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <h2 className="text-4xl md:text-6xl font-heading font-bold uppercase tracking-tight mb-6">
          Would You Like To Start A Project With Us?
        </h2>
        <p className="text-xl text-gray-300 font-sans mb-10 max-w-2xl font-light">
          For more information send an email to sales@bswengineering.com. Our experts are ready to design the perfect solution for your needs.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button asChild size="lg" className="bg-gray-200 text-black font-heading text-xl uppercase tracking-wide h-14 px-10">
            <Link href="/contact">Contact BSW</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white bg-white/10 text-white font-heading text-xl uppercase tracking-wide h-14 px-10 backdrop-blur-sm">
            <a href="tel:+61458419786">Call +61 458419786</a>
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
