import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageBanner } from "@/components/PageBanner";
import { TestimonialsSection, CTASection } from "@/components/BottomSections";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, staggerItem, viewport } from "@/lib/animations";

const moreTestimonials = [
  {
    quote:
      "BSW's engineering team delivered a complex vessel package with excellent documentation and clear communication at every milestone.",
    name: "Operations Manager",
    role: "Process Industry Client",
  },
  {
    quote:
      "The technology team helped us modernize internal tools quickly without disrupting production schedules.",
    name: "IT Lead",
    role: "Manufacturing Enterprise",
  },
  {
    quote:
      "From fabrication quality to on-site coordination, BSW consistently performed like a trusted extension of our project team.",
    name: "Project Director",
    role: "Infrastructure Contractor",
  },
];

export default function Testimonials() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <PageBanner
          title={<>Client <span className="text-primary">Testimonials</span></>}
          description="Feedback from partners who rely on BSW for engineering delivery, fabrication quality, and digital transformation support."
          image="/assets/16e6ebd8-2ebd-4cb8-9f58-2cf9ff8676ac.png"
          breadcrumbs={[{ label: "Testimonials" }]}
        />

        <TestimonialsSection />

        <section className="py-24 bg-secondary border-t border-border">
          <div className="container">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              variants={fadeUp}
              className="max-w-3xl mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold uppercase tracking-tight mb-4">
                More Client Feedback
              </h2>
              <div className="h-1 w-20 bg-primary mb-6" />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {moreTestimonials.map((item) => (
                <motion.div
                  key={item.name}
                  variants={staggerItem}
                  className="p-8 bg-background rounded-xl border border-border"
                >
                  <div className="flex text-primary mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <p className="italic text-muted-foreground mb-6">"{item.quote}"</p>
                  <div>
                    <p className="font-heading font-bold uppercase">{item.name}</p>
                    <p className="text-sm text-muted-foreground">{item.role}</p>
                  </div>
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
