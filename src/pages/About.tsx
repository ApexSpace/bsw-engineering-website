import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { IndustriesSection } from "@/components/IndustriesSection";
import { CertificationsSection, CTASection } from "@/components/BottomSections";
import { Target, Eye, ChevronRight, Globe, Award, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { PageBanner } from "@/components/PageBanner";
import { motion } from "framer-motion";
import { fadeUp, fadeIn, slideLeft, slideRight, scaleIn, staggerContainer, staggerItem, lineReveal, viewport } from "@/lib/animations";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const leadershipRef = useRef<HTMLElement>(null);
  const leadershipLeftRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!leadershipRef.current || !leadershipLeftRef.current) return;
    
    // Pin the left column while the right column scrolls
    ScrollTrigger.create({
      trigger: leadershipRef.current,
      start: "top 20%",
      end: "bottom bottom",
      pin: leadershipLeftRef.current,
      pinSpacing: false,
    });
  }, { scope: leadershipRef });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <PageBanner
          title={<>About <span className="text-primary">BSW Engineering</span></>}
          description="A structured industrial and technology brand. We blend heavy engineering infrastructure with enterprise-grade digital transformation to drive operational excellence worldwide."
          image="/assets/173b9410-faa8-4b01-bd7e-b546af26287a.png"
          breadcrumbs={[{ label: "About" }]}
        />

        {/* Company Overview */}
        <section className="py-24 bg-background">
          <div className="container">
            <motion.div
              initial="hidden" whileInView="visible" viewport={viewport}
              variants={fadeUp}
              className="text-center max-w-4xl mx-auto mb-16"
            >
              <h2 className="text-4xl font-heading font-bold uppercase tracking-tight text-primary mb-6">BSW AUSTRALIA</h2>
              <p className="text-lg text-muted-foreground font-sans leading-relaxed">
                BSW Australia is a leading supplier of industrial services and technologies. For nearly 10 years we have been serving all types of manufacturers, electrical contractors, system integrators and electrical wholesale clients with premium products from leading brands.
              </p>
            </motion.div>

            <motion.div
              initial="hidden" whileInView="visible" viewport={viewport}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {[
                { icon: Globe, title: "Worldwide Shipping", text: "BSW Australia is a leading supplier of industrial services and technologies. For nearly 10 years we have been serving all types of manufacturers, electrical contractors, system integrators and electrical wholesale clients with premium products from leading brands." },
                { icon: Award, title: "Best Quality", text: "BSW are your packaged solution provider of quality electrical products and services to the electrical industry. Our new, fully owned and operated 6,823 square metre national distribution centre in Sydney is the hub for customer and client service capabilities through efficient, accurate and on-time product distribution." },
                { icon: Lock, title: "Secure Payments", text: "BSW Australia is a leading supplier of industrial services and technologies. For nearly 10 years we have been serving all types of manufacturers, electrical contractors, system integrators and electrical wholesale clients with premium products from leading brands." },
              ].map((item, i) => (
                <motion.div key={i} variants={staggerItem} className="border border-border rounded-xl p-5 md:p-8 bg-card hover:shadow-md transition-shadow">
                  <div className="mb-6 text-foreground">
                    <item.icon className="h-12 w-12" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-heading font-bold mb-4">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-24 bg-secondary">
          <div className="container">
            <motion.div
              initial="hidden" whileInView="visible" viewport={viewport}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              <motion.div variants={slideLeft} className="bg-background p-5 md:p-8 rounded-xl border border-border hover:border-primary/50 transition-colors">
                <Target className="h-12 w-12 text-primary mb-6" />
                <h2 className="text-3xl font-heading font-bold uppercase tracking-tight mb-4">Our Mission</h2>
                <p className="text-muted-foreground font-sans text-lg leading-relaxed">
                  To deliver exceptional engineering solutions and technology services that empower industries to operate safer, faster, and more efficiently. We are committed to uncompromised quality and continuous innovation.
                </p>
              </motion.div>
              <motion.div variants={slideRight} className="bg-background p-5 md:p-8 rounded-xl border border-border hover:border-primary/50 transition-colors">
                <Eye className="h-12 w-12 text-primary mb-6" />
                <h2 className="text-3xl font-heading font-bold uppercase tracking-tight mb-4">Our Vision</h2>
                <p className="text-muted-foreground font-sans text-lg leading-relaxed">
                  To be the global partner of choice for industrial enterprises, recognized for seamlessly integrating robust mechanical engineering with intelligent automation technologies.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Divisions Overview */}
        <section className="py-24 bg-background">
          <div className="container">
            <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={fadeUp} className="max-w-3xl mb-16">
              <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-4">Our Divisions</h2>
              <motion.div variants={lineReveal} className="h-1 w-20 bg-primary" />
            </motion.div>

            <motion.div
              initial="hidden" whileInView="visible" viewport={viewport}
              variants={staggerContainer}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12"
            >
              {[
                {
                  title: "Engineering Solutions",
                  desc: "Our Engineering division specializes in the design, fabrication, and installation of heavy-duty industrial equipment. From custom pressure vessels to complex conveyor systems, we build the backbone of your operations.",
                  items: ["Structural Steel Fabrication", "Pressure Vessels & Tanks", "Material Handling Systems"],
                  link: "/engineering",
                },
                {
                  title: "Technology Services",
                  desc: "The Technology division focuses on bringing intelligence to industrial processes. We provide advanced automation, SCADA integration, and IoT solutions that optimize performance and minimize downtime.",
                  items: ["SCADA & HMI Systems", "PLC Programming", "Industrial IoT & Analytics"],
                  link: "/technology",
                },
              ].map((div, i) => (
                <motion.div key={i} variants={staggerItem} className="border border-border rounded-xl p-5 md:p-8 bg-card flex flex-col">
                  <h3 className="text-3xl font-heading font-bold uppercase tracking-tight mb-4">{div.title}</h3>
                  <p className="text-muted-foreground mb-8 flex-grow">{div.desc}</p>
                  <ul className="space-y-3 mb-8 text-sm font-medium">
                    {div.items.map((item, j) => (
                      <li key={j} className="flex items-center gap-2">
                        <ChevronRight className="h-4 w-4 text-primary" /> {item}
                      </li>
                    ))}
                  </ul>
                  <Button asChild variant="outline" className="w-fit font-heading uppercase tracking-wide">
                    <Link to={div.link}>Learn More</Link>
                  </Button>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Leadership / Team - GSAP Sticky Scroll */}
        <section ref={leadershipRef} className="py-24 bg-secondary relative z-10">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start relative min-h-[80vh]">
              <div ref={leadershipLeftRef} className="lg:col-span-4 space-y-8 flex flex-col pt-10">
                <div>
                  <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-4">Leadership Team</h2>
                  <div className="h-1 w-20 bg-primary mb-6" />
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Guided by decades of industry experience, our leadership team is dedicated to driving innovation and delivering excellence across every project.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8 flex flex-col gap-12 pt-10 pb-32">
                {[
                  { name: "Robert Chen", role: "Chief Executive Officer", image: "/assets/ced6cc89-6e79-460a-b104-b846260e8280.png" },
                  { name: "Elena Rodriguez", role: "VP of Engineering", image: "/assets/5b5fd04d-05a1-4506-8d07-b32778a509d2.png" },
                  { name: "Marcus Johnson", role: "VP of Technology", image: "/assets/4c39ff87-7a5e-4c11-a379-2e86d3940083.png" }
                ].map((leader, i) => (
                  <div 
                    key={i} 
                    className="sticky group cursor-pointer flex flex-col sm:flex-row gap-8 items-center bg-background p-6 rounded-2xl border border-border shadow-lg transition-all"
                    style={{ top: `calc(10rem + ${i * 2}rem)` }}
                  >
                    <div className="relative h-64 w-full sm:w-64 shrink-0 rounded-xl overflow-hidden bg-secondary">
                      <img 
                        src={leader.image} 
                        alt={leader.name} 
                        className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div>
                      <h3 className="text-3xl font-heading font-bold uppercase tracking-tight mb-2">{leader.name}</h3>
                      <p className="text-primary font-medium text-lg mb-4">{leader.role}</p>
                      <p className="text-muted-foreground leading-relaxed">
                        With extensive experience in industrial operations and strategic growth, {leader.name.split(' ')[0]} drives the company's vision forward, ensuring we maintain our position as industry leaders while fostering a culture of innovation and excellence.
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <IndustriesSection />
        <CertificationsSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}
