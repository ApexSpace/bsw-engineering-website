import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, TrendingUp, Clock, ShieldCheck, Zap } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { CTASection } from "@/components/BottomSections";
import { motion } from "framer-motion";
import { fadeUp, fadeIn, slideLeft, slideRight, scaleIn, staggerContainer, staggerItem, lineReveal, viewport } from "@/lib/animations";

export default function CaseStudies() {
  const engineeringProjects = [
    {
      title: "High-Pressure Vessel Integration",
      client: "Global Chemical Corp",
      industry: "Chemical Processing",
      challenge: "Existing storage infrastructure was failing under increased production loads, causing safety concerns and bottlenecks.",
      solution: "Designed and installed three custom ASME-certified high-pressure separators with advanced corrosion-resistant alloys.",
      results: ["Zero safety incidents post-install", "40% increase in storage capacity", "ASME U-Stamp certified compliance"],
      image: "/assets/b1e95c88-ceb5-4045-9d3a-fece60ac9f72.png",
    },
    {
      title: "Automotive Plant Conveyor Overhaul",
      client: "Apex Motors",
      industry: "Manufacturing",
      challenge: "Legacy material handling systems were causing frequent downtime and limiting throughput for a new EV line.",
      solution: "Implemented a 2km automated conveyor network integrating seamlessly with existing robotic assembly cells.",
      results: ["45% throughput increase", "Reduced maintenance downtime by 60%", "Seamless integration with existing robotics"],
      image: "/assets/672c1e65-f102-4ca0-8414-ff17c663519f.png",
    }
  ];

  const technologyProjects = [
    {
      title: "Offshore Platform SCADA Upgrade",
      client: "North Sea Energy",
      industry: "Oil & Gas",
      challenge: "Outdated legacy DCS systems lacked visibility and were increasingly vulnerable to cyber threats.",
      solution: "Complete overhaul with modern, redundant PLC architecture and a centralized, secure HMI/SCADA interface.",
      results: ["30% reduction in downtime", "Real-time remote monitoring enabled", "ISA/IEC 62443 cybersecurity compliance"],
      image: "/assets/27f7917a-5658-44c1-91fb-0b8fa8b1c5d0.png",
    },
    {
      title: "Predictive Maintenance IoT Deployment",
      client: "SteelWorks Heavy Industries",
      industry: "Steel Manufacturing",
      challenge: "Unexpected equipment failures were costing millions annually in lost production and emergency repairs.",
      solution: "Deployed a comprehensive Industrial IoT sensor network with edge computing and cloud-based predictive analytics.",
      results: ["$2.4M saved in maintenance costs", "85% accuracy in failure prediction", "Extended equipment lifespan by 15%"],
      image: "/assets/ed62c254-8ed3-4c1f-98bd-ebdfbb5867f8.png",
    }
  ];

  const outcomes = [
    { icon: TrendingUp, value: "45%", label: "Average Efficiency Gain" },
    { icon: Clock, value: "60%", label: "Downtime Reduction" },
    { icon: ShieldCheck, value: "100%", label: "Safety Compliance" },
    { icon: Zap, value: "$10M+", label: "Client Cost Savings" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <PageBanner
        title={<>Case <span className="text-primary">Studies</span></>}
        description="Explore how BSW Engineering delivers measurable impact through integrated engineering and technology solutions across heavy industries worldwide."
        image="/assets/53743fca-0a8d-45a1-933d-a6ac9a1ca806.png"
        breadcrumbs={[{ label: "Case Studies" }]}
      />

      {/* Client Outcomes Bar */}
      <section className="py-12 bg-primary text-primary-foreground">
        <div className="container">
          <motion.div
            initial="hidden" whileInView="visible" viewport={viewport}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {outcomes.map((outcome, idx) => (
              <motion.div key={idx} variants={staggerItem} className="flex flex-col items-center text-center">
                <outcome.icon className="h-8 w-8 mb-4 opacity-80" />
                <div className="text-4xl font-heading font-bold uppercase tracking-tight mb-2">{outcome.value}</div>
                <div className="text-sm font-medium uppercase tracking-widest opacity-80">{outcome.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Engineering Projects */}
      <section className="py-24 bg-background">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={fadeUp} className="mb-16">
            <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-4">Engineering Projects</h2>
            <motion.div variants={lineReveal} className="h-1 w-20 bg-primary mb-4" />
            <p className="text-lg text-muted-foreground max-w-2xl">Structural, mechanical, and industrial supply solutions built for extreme environments.</p>
          </motion.div>

          <div className="space-y-24">
            {engineeringProjects.map((project, idx) => (
              <div key={idx} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center`}>
                <motion.div
                  initial="hidden" whileInView="visible" viewport={viewport}
                  variants={idx % 2 === 0 ? slideLeft : slideRight}
                  className={idx % 2 !== 0 ? 'lg:order-2' : ''}
                >
                  <div className="relative h-[400px] rounded-xl overflow-hidden border border-border group">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                    />
                  </div>
                </motion.div>
                <motion.div
                  initial="hidden" whileInView="visible" viewport={viewport}
                  variants={idx % 2 === 0 ? slideRight : slideLeft}
                  className={idx % 2 !== 0 ? 'lg:order-1' : ''}
                >
                  <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest rounded-full mb-6">
                    {project.industry}
                  </div>
                  <h3 className="text-3xl font-heading font-bold uppercase tracking-tight mb-2">{project.title}</h3>
                  <div className="text-sm font-medium text-muted-foreground mb-8">Client: {project.client}</div>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-heading font-bold uppercase tracking-widest text-foreground mb-2">The Challenge</h4>
                      <p className="text-muted-foreground leading-relaxed">{project.challenge}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-heading font-bold uppercase tracking-widest text-foreground mb-2">The Solution</h4>
                      <p className="text-muted-foreground leading-relaxed">{project.solution}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-heading font-bold uppercase tracking-widest text-primary mb-3">Key Results</h4>
                      <motion.ul
                        initial="hidden" whileInView="visible" viewport={viewport}
                        variants={staggerContainer}
                        className="space-y-2"
                      >
                        {project.results.map((result, rIdx) => (
                          <motion.li key={rIdx} variants={staggerItem} className="flex items-start gap-3">
                            <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                            <span className="font-medium">{result}</span>
                          </motion.li>
                        ))}
                      </motion.ul>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Projects */}
      <section className="py-24 bg-secondary border-t border-border">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={fadeUp} className="mb-16">
            <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-4">Technology Projects</h2>
            <motion.div variants={lineReveal} className="h-1 w-20 bg-primary mb-4" />
            <p className="text-lg text-muted-foreground max-w-2xl">Digital transformation, automation, and industrial software implementations.</p>
          </motion.div>

          <div className="space-y-24">
            {technologyProjects.map((project, idx) => (
              <div key={idx} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial="hidden" whileInView="visible" viewport={viewport}
                  variants={idx % 2 === 0 ? slideLeft : slideRight}
                  className={idx % 2 !== 0 ? 'lg:order-2' : ''}
                >
                  <div className="relative h-[400px] rounded-xl overflow-hidden border border-border group">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                    />
                  </div>
                </motion.div>
                <motion.div
                  initial="hidden" whileInView="visible" viewport={viewport}
                  variants={idx % 2 === 0 ? slideRight : slideLeft}
                  className={idx % 2 !== 0 ? 'lg:order-1' : ''}
                >
                  <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest rounded-full mb-6">
                    {project.industry}
                  </div>
                  <h3 className="text-3xl font-heading font-bold uppercase tracking-tight mb-2">{project.title}</h3>
                  <div className="text-sm font-medium text-muted-foreground mb-8">Client: {project.client}</div>
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-heading font-bold uppercase tracking-widest text-foreground mb-2">The Challenge</h4>
                      <p className="text-muted-foreground leading-relaxed">{project.challenge}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-heading font-bold uppercase tracking-widest text-foreground mb-2">The Solution</h4>
                      <p className="text-muted-foreground leading-relaxed">{project.solution}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-heading font-bold uppercase tracking-widest text-primary mb-3">Key Results</h4>
                      <motion.ul
                        initial="hidden" whileInView="visible" viewport={viewport}
                        variants={staggerContainer}
                        className="space-y-2"
                      >
                        {project.results.map((result, rIdx) => (
                          <motion.li key={rIdx} variants={staggerItem} className="flex items-start gap-3">
                            <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                            <span className="font-medium">{result}</span>
                          </motion.li>
                        ))}
                      </motion.ul>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-background border-t border-border">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={fadeUp} className="max-w-3xl mb-16">
            <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-4">Client Testimonials</h2>
            <motion.div variants={lineReveal} className="h-1 w-20 bg-primary mb-4" />
            <p className="text-lg text-muted-foreground">What industry leaders say about partnering with BSW Engineering.</p>
          </motion.div>
          
          <motion.div
            initial="hidden" whileInView="visible" viewport={viewport}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {[
              {
                quote: "BSW's integration of our new conveyor system with our legacy robotics was seamless. Their team understood our throughput constraints and delivered a solution that exceeded our expectations.",
                initials: "JD", name: "James Donovan", role: "Operations Director, Apex Motors"
              },
              {
                quote: "The SCADA upgrade they performed on our offshore rig was executed flawlessly. The new interface gives our operators unprecedented visibility, directly contributing to our 30% reduction in downtime.",
                initials: "SL", name: "Sarah Lawson", role: "Facility Manager, North Sea Energy"
              }
            ].map((t, i) => (
              <motion.div key={i} variants={staggerItem} className="bg-secondary p-8 rounded-xl border border-border relative">
                <div className="text-6xl text-primary/20 font-serif absolute top-4 left-4">"</div>
                <p className="text-lg italic text-muted-foreground mb-6 relative z-10 pt-4">"{t.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center font-heading font-bold text-primary">{t.initials}</div>
                  <div>
                    <div className="font-bold uppercase tracking-tight">{t.name}</div>
                    <div className="text-sm text-muted-foreground">{t.role}</div>
                  </div>
                </div>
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
