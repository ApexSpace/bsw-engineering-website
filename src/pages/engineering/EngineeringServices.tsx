import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Wrench, PackageSearch, Lightbulb, HardHat, CheckCircle2, Factory } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { CTASection } from "@/components/BottomSections";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, staggerItem, lineReveal, viewport } from "@/lib/animations";

const services = [
  { Icon: Factory, title: "Industrial Supply Services", desc: "Reliable sourcing and delivery of critical industrial components, raw materials, and specialized equipment to keep your operations running smoothly without interruption.", items: ["Bulk material supply", "Specialized heavy equipment", "Consumables & spare parts"] },
  { Icon: PackageSearch, title: "Procurement Services", desc: "Strategic global sourcing, vendor management, and supply chain optimization tailored to the complex requirements of large-scale engineering and industrial projects.", items: ["Global vendor network", "Contract negotiation", "Supply chain logistics"] },
  { Icon: Lightbulb, title: "Technical Consultation", desc: "Expert engineering advice, feasibility studies, and design reviews to ensure your projects meet regulatory standards and perform optimally under demanding conditions.", items: ["Feasibility & risk analysis", "Code compliance (ASME, API)", "Design optimization"] },
  { Icon: Wrench, title: "Maintenance Services", desc: "Comprehensive lifecycle maintenance, preventative care, and emergency repair services to maximize uptime and extend the operational life of your critical assets.", items: ["Preventative maintenance", "Emergency field repairs", "Asset lifecycle management"] },
  { Icon: HardHat, title: "Project Support", desc: "End-to-end project management, site supervision, and technical staffing to support your engineering initiatives from initial planning through to final commissioning.", items: ["On-site supervision", "Project management", "Testing & commissioning"], span: "md:col-span-2 lg:col-span-1" },
];

export default function EngineeringServices() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <PageBanner
        title={<>Engineering <br /><span className="text-primary">Services</span></>}
        description="Comprehensive engineering support, from industrial supply and global procurement to expert technical consultation and lifecycle maintenance."
        image="/assets/4aeb43fd-ecd9-44ad-8299-7d8be70d59a6.png"
        breadcrumbs={[
          { label: "Engineering", href: "/engineering" },
          { label: "Engineering Services" }
        ]}
      />

      {/* Services Grid */}
      <section className="py-24 bg-background">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={fadeUp} className="mb-12">
            <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-4">Our Services</h2>
            <motion.div variants={lineReveal} className="h-1 w-20 bg-primary" />
          </motion.div>

          <motion.div
            initial="hidden" whileInView="visible" viewport={viewport}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.map((service, i) => (
              <motion.div key={i} variants={staggerItem} className={`bg-secondary p-8 rounded-xl border border-border group hover:border-primary/50 transition-colors ${service.span || ""}`}>
                <div className="w-14 h-14 bg-background rounded-lg flex items-center justify-center border border-border mb-6 group-hover:bg-primary/10 transition-colors">
                  <service.Icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-heading font-bold uppercase tracking-tight mb-4">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{service.desc}</p>
                <ul className="space-y-3 mb-8">
                  {service.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
}
