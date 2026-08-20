import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export function DivisionsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    if (!containerRef.current) return;

    // Stacking cards effect
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      
      ScrollTrigger.create({
        trigger: card,
        start: "top 20%",
        endTrigger: containerRef.current,
        end: "bottom bottom",
        pin: true,
        pinSpacing: false,
      });

      // Add a slight scale down effect as the next card comes up
      if (i < cardsRef.current.length - 1) {
        gsap.to(card, {
          scale: 0.95,
          opacity: 0.5,
          ease: "none",
          scrollTrigger: {
            trigger: cardsRef.current[i + 1],
            start: "top 80%",
            end: "top 20%",
            scrub: true,
          }
        });
      }
    });

  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="divisions" className="py-24 bg-secondary relative z-20">
      <div className="container">
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold uppercase tracking-tight mb-4">
            Our Core <span className="text-primary">Divisions</span>
          </h2>
          <div className="h-1 w-20 bg-primary mb-6"></div>
          <p className="text-lg text-muted-foreground font-sans">
            Our clear business architecture operates through two specialized enterprise divisions, ensuring deep domain expertise and structured digital transformation.
          </p>
        </div>

        <div className="relative pb-32">
          {/* Engineering Division */}
          <div 
            ref={(el) => {
              cardsRef.current[0] = el;
            }}
            className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card shadow-2xl mb-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="aspect-[4/3] lg:aspect-auto h-full overflow-hidden">
                <img 
                  src="/assets/96ed8578-365b-425a-beef-b65d5d8bb69f.png" 
                  alt="Engineering Division" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>
              <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-3xl md:text-4xl font-heading font-bold uppercase text-primary">Engineering Solutions</h3>
                  <span className="text-5xl font-heading font-bold text-muted/20">01</span>
                </div>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Comprehensive mechanical and structural engineering solutions. From custom fabrication to large-scale industrial equipment, our engineering division delivers robust, reliable, and precision-crafted products designed to withstand the toughest environments.
                </p>
                <ul className="space-y-4 mb-10 text-base font-medium">
                  <li className="flex items-center gap-3"><div className="h-2 w-2 rounded-full bg-primary"></div> Custom Fabrication</li>
                  <li className="flex items-center gap-3"><div className="h-2 w-2 rounded-full bg-primary"></div> Industrial Equipment</li>
                  <li className="flex items-center gap-3"><div className="h-2 w-2 rounded-full bg-primary"></div> Maintenance & Overhaul</li>
                </ul>
                <Button asChild size="lg" className="w-fit font-heading uppercase tracking-wide bg-primary text-primary-foreground hover:bg-primary/90 transition-colors h-14 px-8">
                  <Link href="/engineering">Explore Engineering <ArrowRight className="ml-2 h-5 w-5" /></Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Technology Division */}
          <div 
            ref={(el) => {
              cardsRef.current[1] = el;
            }}
            className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card shadow-2xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="aspect-[4/3] lg:aspect-auto h-full overflow-hidden">
                <img 
                  src="/assets/5cb048d2-4cd6-4ef7-9f4f-e2a676633780.png" 
                  alt="Technology Division" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>
              <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-3xl md:text-4xl font-heading font-bold uppercase text-accent">Technology Services</h3>
                  <span className="text-5xl font-heading font-bold text-muted/20">02</span>
                </div>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Advanced automation, control systems, and digital integration. Our technology division brings intelligence to heavy industry, optimizing processes, enhancing monitoring, and driving operational efficiency through state-of-the-art tech solutions.
                </p>
                <ul className="space-y-4 mb-10 text-base font-medium">
                  <li className="flex items-center gap-3"><div className="h-2 w-2 rounded-full bg-accent"></div> Industrial Automation</li>
                  <li className="flex items-center gap-3"><div className="h-2 w-2 rounded-full bg-accent"></div> Control Systems (SCADA)</li>
                  <li className="flex items-center gap-3"><div className="h-2 w-2 rounded-full bg-accent"></div> IoT & Remote Monitoring</li>
                </ul>
                <Button asChild size="lg" className="w-fit font-heading uppercase tracking-wide bg-accent text-white hover:bg-accent/90 transition-colors h-14 px-8">
                  <Link href="/technology">Explore Technology <ArrowRight className="ml-2 h-5 w-5" /></Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
