import { Factory, Cpu, ShieldCheck } from "lucide-react";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export function OverviewSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useGSAP(() => {
    if (!sectionRef.current || !leftColRef.current || !rightColRef.current || !imageRef.current) return;

    // Pin the left column while the right column scrolls
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 15%",
      end: "bottom bottom",
      pin: leftColRef.current,
      pinSpacing: false,
    });

    // Image parallax
    gsap.fromTo(
      imageRef.current,
      { yPercent: -15, scale: 1.1 },
      {
        yPercent: 15,
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );

    // Fade in text elements
    gsap.from(".overview-text-reveal", {
      y: 50,
      opacity: 0,
      stagger: 0.1,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
      },
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} id="overview" className="py-24 bg-background relative z-10">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start relative min-h-[80vh]">
          {/* Left Column - Pinned */}
          <div ref={leftColRef} className="space-y-8 flex flex-col justify-center lg:h-[70vh]">
            <div>
              <h2 className="overview-text-reveal text-4xl md:text-5xl lg:text-6xl font-heading font-bold uppercase tracking-tight mb-4 text-left leading-tight">
                Structured <br/><span className="text-primary">Business Architecture</span>
              </h2>
              <div className="overview-text-reveal h-1 w-20 bg-primary mb-6"></div>
              <p className="overview-text-reveal text-lg text-muted-foreground font-sans leading-relaxed text-left max-w-xl">
                BSW Australia is a leading supplier of industrial services and technologies. For nearly 10 years we have been serving all types of manufacturers, electrical contractors, system integrators and electrical wholesale clients with premium products from leading brands.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12">
              <div className="overview-text-reveal p-6 md:p-8 bg-secondary/50 backdrop-blur-sm rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-500 text-left group hover:shadow-2xl hover:shadow-primary/5">
                <Factory className="h-12 w-12 text-primary mb-6 group-hover:scale-110 transition-transform duration-500" />
                <h3 className="font-heading text-2xl font-semibold uppercase mb-3">Engineering</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">Enterprise-grade mechanical solutions and industrial infrastructure designed for demanding environments.</p>
              </div>
              <div className="overview-text-reveal p-6 md:p-8 bg-secondary/50 backdrop-blur-sm rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-500 text-left group hover:shadow-2xl hover:shadow-primary/5">
                <Cpu className="h-12 w-12 text-primary mb-6 group-hover:scale-110 transition-transform duration-500" />
                <h3 className="font-heading text-2xl font-semibold uppercase mb-3">Technology</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">Comprehensive digital transformation, advanced automation, and enterprise integration services.</p>
              </div>
            </div>
          </div>
          
          {/* Right Column - Scrolls */}
          <div ref={rightColRef} className="relative h-[60vh] lg:h-[120vh] w-full pt-10 lg:pt-0">
            <div className="sticky top-24 w-full h-[60vh] lg:h-[70vh] rounded-2xl overflow-hidden relative z-10 border border-border/50 shadow-2xl">
              <img 
                ref={imageRef}
                src="/assets/96ed8578-365b-425a-beef-b65d5d8bb69f.png" 
                alt="BSW Engineering Operations" 
                className="absolute inset-0 w-full h-[130%] object-cover -top-[15%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute top-1/4 -right-6 w-64 h-64 bg-primary/10 rounded-full blur-3xl z-0 pointer-events-none"></div>
            <div className="absolute bottom-1/4 -left-6 w-64 h-64 bg-accent/10 rounded-full blur-3xl z-0 pointer-events-none"></div>
            
            <div className="absolute top-[40%] -right-12 p-6 bg-card/90 backdrop-blur-md border border-border rounded-xl shadow-2xl z-20 max-w-[220px] hidden lg:block hover:scale-105 transition-transform duration-500">
              <ShieldCheck className="h-10 w-10 text-primary mb-4" />
              <p className="font-heading font-bold text-2xl uppercase">ISO Certified</p>
              <p className="text-sm text-muted-foreground mt-2">Excellence in Quality Management & Safety</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
