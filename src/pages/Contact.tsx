import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { CTASection } from "@/components/BottomSections";
import { motion } from "framer-motion";
import { fadeUp, slideLeft, slideRight, staggerContainer, staggerItem, lineReveal, viewport } from "@/lib/animations";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <PageBanner
        title={<>Contact <span className="text-primary">BSW</span></>}
        description="Connect with our engineering and technology experts to discuss your industrial requirements, request a quote, or schedule a technical consultation."
        image="/assets/b03edb64-c25e-46e5-9fe5-fc82d39099a3.png"
        breadcrumbs={[{ label: "Contact" }]}
      />

      {/* Queries Section */}
      <section className="py-16 bg-background">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={fadeUp} className="text-center mb-12">
            <h2 className="text-xl font-heading font-bold text-foreground mb-2">Have any queries?</h2>
            <h3 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6">We're here to help.</h3>
            <div className="w-12 h-0.5 bg-foreground mx-auto"></div>
          </motion.div>
          
          <motion.div
            initial="hidden" whileInView="visible" viewport={viewport}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
          >
            {[
              { label: "Sales", value: "+61 406 281 503", href: "tel:+61406281503" },
              { label: "Complaints", value: "+61 406 281 503", href: "tel:+61406281503" },
              { label: "Returns", value: "admin@bswengineering.com", href: "mailto:admin@bswengineering.com" },
              { label: "Marketing", value: "orders@bswengineering.com", href: "mailto:orders@bswengineering.com" },
            ].map((dept, i) => (
              <motion.div key={i} variants={staggerItem} className="bg-card border border-border p-5 md:p-8 rounded-lg text-center hover:shadow-md transition-shadow">
                <h4 className="text-xl font-heading font-bold mb-4">{dept.label}</h4>
                <a href={dept.href} className="text-base font-bold text-foreground hover:text-primary transition-colors break-all">{dept.value}</a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Left Column: Contact Info */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={viewport}
              variants={slideLeft}
              className="lg:col-span-4 space-y-12"
            >
              <div>
                <h3 className="text-2xl font-heading font-bold uppercase tracking-tight mb-6">Global Headquarters</h3>
                <motion.ul
                  initial="hidden" whileInView="visible" viewport={viewport}
                  variants={staggerContainer}
                  className="space-y-6"
                >
                  <motion.li variants={staggerItem} className="flex gap-4">
                    <div className="w-10 h-10 rounded bg-secondary flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-bold text-foreground mb-1">Address</div>
                      <div className="text-muted-foreground leading-relaxed">Sydney, Australia</div>
                    </div>
                  </motion.li>
                  <motion.li variants={staggerItem} className="flex gap-4">
                    <div className="w-10 h-10 rounded bg-secondary flex items-center justify-center shrink-0">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-bold text-foreground mb-1">Office Hours</div>
                      <div className="text-muted-foreground leading-relaxed">
                        Monday - Friday<br />8:00 AM - 6:00 PM (CST)
                      </div>
                    </div>
                  </motion.li>
                </motion.ul>
              </div>
            </motion.div>

            {/* Right Column: Form */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={viewport}
              variants={slideRight}
              className="lg:col-span-8"
            >
              <div className="bg-secondary/30 border border-border p-5 md:p-8 lg:p-12 rounded-xl">
                <div className="mb-8">
                  <h3 className="text-2xl font-heading font-bold uppercase tracking-tight mb-2">How can we help you?</h3>
                  <p className="text-muted-foreground text-sm">Select the type of inquiry below and fill out the required information.</p>
                </div>
                
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" placeholder="John" className="bg-background" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" placeholder="Doe" className="bg-background" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" placeholder="john@company.com" className="bg-background" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="department">Department</Label>
                      <Select>
                        <SelectTrigger className="bg-background">
                          <SelectValue placeholder="Select Department" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general">General Inquiry</SelectItem>
                          <SelectItem value="engineering">Engineering Division</SelectItem>
                          <SelectItem value="technology">Technology Division</SelectItem>
                          <SelectItem value="support">Technical Support</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" placeholder="How can we help you?" className="min-h-[150px] bg-background" />
                  </div>

                  <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-accent font-heading tracking-wide uppercase py-6">
                    Send Message
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <motion.section
        initial="hidden" whileInView="visible" viewport={viewport}
        variants={fadeUp}
        className="h-[400px] w-full bg-secondary relative"
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d424145.96803273295!2d150.65178550186716!3d-33.84735520970591!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b129838f39a743f%3A0x3017d681632a850!2sSydney%20NSW%2C%20Australia!5e0!3m2!1sen!2sus!4v1714157493261!5m2!1sen!2sus"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="BSW Engineering Location"
        ></iframe>
      </motion.section>

      <CTASection />
      <Footer />
    </div>
  );
}
