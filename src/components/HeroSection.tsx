import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current || !bgRef.current || !contentRef.current) return;

    // Parallax background
    gsap.to(bgRef.current, {
      yPercent: 30,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    // Content fade and move up on scroll
    gsap.to(contentRef.current, {
      y: 100,
      opacity: 0,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    // Initial reveal animation
    const tl = gsap.timeline();
    
    tl.fromTo(
      ".hero-title-line",
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power4.out", delay: 0.2 }
    )
    .fromTo(
      ".hero-desc",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
      "-=0.6"
    )
    .fromTo(
      ".hero-btn",
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" },
      "-=0.6"
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative min-h-[750px] md:min-h-[850px] h-[90vh] w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image */}
      <div ref={bgRef} className="absolute inset-0 z-0 h-[120%] -top-[10%]">
        <img 
          src="/assets/16e6ebd8-2ebd-4cb8-9f58-2cf9ff8676ac.png" 
          alt="Modern Industrial Engineering Facility" 
          className="w-full h-full object-cover object-center"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
      </div>

      <div ref={contentRef} className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center pt-32 pb-20 md:pb-12">
        <div className="space-y-8 max-w-3xl pb-8">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-white leading-[1.1] uppercase tracking-tight overflow-hidden">
            <div className="hero-title-line">ENGINEERING</div>
            <div className="hero-title-line text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">SOLUTIONS</div>
            <div className="hero-title-line">& SUPPLIES</div>
          </h1>
          
          <p className="hero-desc text-lg md:text-xl text-gray-300 font-sans max-w-2xl font-light leading-relaxed">
            BSW Australia is a leading supplier of industrial services and technologies. For nearly 10 years we have been serving all types of manufacturers, electrical contractors, system integrators and electrical wholesale clients with premium products from leading brands.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <Button asChild size="lg" className="hero-btn bg-accent text-white font-heading text-xl uppercase tracking-wide h-14 px-8 group transition-all duration-300 hover:bg-white hover:text-black">
              <Link to="/engineering">
                Explore Solutions
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-2" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="hero-btn border-white/30 bg-white/5 hover:bg-white/10 text-white font-heading text-xl uppercase tracking-wide h-14 px-8 backdrop-blur-sm transition-all duration-300">
              <Link to="/about">
                Our Divisions
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
