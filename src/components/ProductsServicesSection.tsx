import { CheckCircle2 } from "lucide-react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export function ProductsServicesSection() {
  return (
    <section id="products" className="py-24 bg-secondary">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-3xl mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold uppercase tracking-tight mb-4">
            Featured <span className="text-primary">Capabilities</span>
          </h2>
          <div className="h-1 w-20 bg-primary mb-6"></div>
          <p className="text-lg text-muted-foreground font-sans">
            A snapshot of our premier engineering products and technology services.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Products */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="bg-card rounded-xl border border-border p-6 md:p-8 flex flex-col"
          >
            <h3 className="text-3xl font-heading font-bold uppercase mb-6 flex items-center gap-4">
              <span className="w-8 h-1 bg-primary"></span>
              Engineering Products
            </h3>
            <ul className="space-y-6 flex-1">
              {[
                { title: "Heavy Duty Conveyor Systems", desc: "Custom designed material handling solutions for mining and manufacturing." },
                { title: "Industrial Pressure Vessels", desc: "ASME certified vessels engineered for high-pressure applications." },
                { title: "Precision Machined Components", desc: "High-tolerance parts fabricated from specialized alloys." }
              ].map((item, i) => (
                <li key={i} className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-heading text-xl font-bold uppercase">{item.title}</h4>
                    <p className="text-muted-foreground mt-1">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex justify-center w-full">
              <Button asChild variant="default" className="font-heading text-base uppercase tracking-wide px-8 w-fit">
                <Link to="/engineering">View All Products &rarr;</Link>
              </Button>
            </div>
          </motion.div>

          {/* Services */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
            id="services" 
            className="bg-card rounded-xl border border-border p-6 md:p-8 flex flex-col"
          >
            <h3 className="text-3xl font-heading font-bold uppercase mb-6 flex items-center gap-4">
              <span className="w-8 h-1 bg-accent"></span>
              Technology Services
            </h3>
            <ul className="space-y-6 flex-1">
              {[
                { title: "Web Development", desc: "Custom, responsive web applications tailored to your business needs." },
                { title: "Software Quality Insure", desc: "Rigorous testing and QA to guarantee flawless software performance." },
                { title: "App Development", desc: "Innovative and user-centric mobile applications for iOS and Android." }
              ].map((item, i) => (
                <li key={i} className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                  <div>
                    <h4 className="font-heading text-xl font-bold uppercase">{item.title}</h4>
                    <p className="text-muted-foreground mt-1">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex justify-center w-full">
              <Button asChild variant="default" className="font-heading text-base uppercase tracking-wide px-8 w-fit">
                <Link to="/technology/services">View All Services &rarr;</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
