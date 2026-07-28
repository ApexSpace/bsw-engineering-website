import { Pickaxe, Droplets, Cpu, Car, HardHat, Box, Shield, Zap, Apple, BatteryCharging, Wind, Train, Film, Sun, Factory, Server, UtilityPole } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export function IndustriesSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const industries = [
    { icon: <Pickaxe className="h-10 w-10" />, name: "Mining" },
    { icon: <Droplets className="h-10 w-10" />, name: "Oil & Gas" },
    { icon: <Cpu className="h-10 w-10" />, name: "Automation" },
    { icon: <Car className="h-10 w-10" />, name: "Automotive" },
    { icon: <HardHat className="h-10 w-10" />, name: "Construction" },
    { icon: <Box className="h-10 w-10" />, name: "Cranes & Conveyors" },
    { icon: <Shield className="h-10 w-10" />, name: "Defence" },
    { icon: <Zap className="h-10 w-10" />, name: "Electrical" },
  ];

  useGSAP(() => {
    if (!containerRef.current) return;

    const cards = containerRef.current.querySelectorAll(".industry-card");
    if (!cards.length) return;

    gsap.fromTo(
      cards,
      { y: 80, opacity: 0, rotationX: 30, transformOrigin: "center top" },
      {
        y: 0,
        opacity: 1,
        rotationX: 0,
        stagger: 0.08,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      }
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="industries" className="py-32 bg-background border-t border-border/50 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent/5 blur-[120px]"></div>
      </div>

      <div className="container relative z-10">
        <div className="flex flex-col md:flex-row gap-12 items-end mb-20">
          <div className="flex-1">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold uppercase tracking-tight mb-4">
              Industries We <span className="text-primary">Serve</span>
            </h2>
            <div className="h-1 w-20 bg-primary mb-6"></div>
            <p className="text-lg text-muted-foreground font-sans max-w-2xl leading-relaxed">
              Our diverse expertise allows us to deliver tailored engineering and technology solutions across critical industrial sectors globally.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {industries.slice(0, 8).map((ind, i) => (
            <div 
              key={i} 
              className="industry-card group flex flex-col items-center justify-center p-10 bg-secondary/80 backdrop-blur-sm rounded-2xl border border-border hover:border-primary/50 hover:bg-secondary transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 opacity-0"
            >
              <div 
                className="text-muted-foreground group-hover:text-primary transition-colors duration-500 mb-6 group-hover:scale-110"
              >
                {ind.icon}
              </div>
              <h3 className="font-heading font-semibold text-xl uppercase text-center tracking-wide">{ind.name}</h3>
            </div>
          ))}
        </div>
        
        <div className="mt-16 flex justify-center">
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-accent hover:text-white font-heading text-lg tracking-wide uppercase px-10 h-16 transition-all duration-300 shadow-xl hover:shadow-accent/20 hover:scale-105">
            <Link to="/industries">View All Industries</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
