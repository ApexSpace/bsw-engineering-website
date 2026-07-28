import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight, Download, FileText, Settings, ArrowUpRight, Layers, Zap, Cog, MoveRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PageBanner } from "@/components/PageBanner";
import { CTASection } from "@/components/BottomSections";
const HERO_IMG = "/assets/6ebdef56-f3bc-4b76-8c52-dc1b81d4f256.png";
const DETAIL_IMG = "/assets/4aeb43fd-ecd9-44ad-8299-7d8be70d59a6.png";

const specs = [
  { label: "Belt Width", value: "300mm to 2,400mm" },
  { label: "Conveyor Length", value: "Up to 5 kilometres per flight" },
  { label: "Capacity", value: "Up to 10,000 TPH" },
  { label: "Belt Speed", value: "0.5 to 6.0 m/s" },
  { label: "Inclination", value: "Up to 18° (standard) / 30° (cleated)" },
  { label: "Drive Power", value: "0.75 kW to 2,500 kW" },
];

const types = [
  { icon: MoveRight, title: "Overland Conveyors", desc: "Long-distance bulk material transport over rugged terrain, engineered for minimal transfer points and maximum reliability." },
  { icon: ArrowUpRight, title: "Inclined Conveyors", desc: "High-angle and steep-incline systems for elevation changes using pocket belts, chevron belts, or sandwich belt technology." },
  { icon: Layers, title: "Radial Stackers", desc: "Motorised radial stackers for stockpile formation at mines, quarries, and port terminals with remote operation capability." },
  { icon: Cog, title: "Feeder Conveyors", desc: "Apron, belt, and vibrating feeder systems for controlled extraction from hoppers, bins, and stockpiles." },
  { icon: Zap, title: "In-Plant Conveyors", desc: "Internal plant conveying for manufacturing, processing, and packaging facilities with tight layout constraints." },
  { icon: Settings, title: "Tripper Conveyors", desc: "Travelling tripper systems for uniform loading of silo arrays, bunkers, and long stockpiles." },
];

const applications = [
  { industry: "Mining", use: "ROM ore, crushed aggregate, coal, and concentrate transport" },
  { industry: "Ports & Terminals", use: "Ship loading/unloading, yard conveying, and stockpile management" },
  { industry: "Quarrying", use: "Crushed rock, sand, and gravel primary, secondary, and tertiary conveying" },
  { industry: "Steel & Metals", use: "Hot and cold material handling in sinter, blast furnace, and rolling mill operations" },
  { industry: "Agriculture", use: "Grain, fertiliser, and biomass bulk material handling" },
  { industry: "Cement & Lime", use: "Clinker, limestone, and finished cement bulk conveying and storage" },
];

export default function ConveyorSystems() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>


        {/* ── Hero ── */}
        <PageBanner
          title={<>Conveyor <span className="text-primary">Systems</span></>}
          description="Heavy-duty bulk material handling conveyor systems for mining, ports, quarrying, and industrial processing. Designed for high throughput, low maintenance, and continuous duty operation."
          image={HERO_IMG}
          breadcrumbs={[
            { label: "Engineering", href: "/engineering" },
          { label: "Conveyor Systems" }
          ]}
        />

        {/* ── Technical Description ── */}
        <section className="py-20 bg-background border-b border-border">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="inline-flex items-center gap-2 mb-4">
                  <div className="h-px w-8 bg-primary" />
                  <span className="text-primary font-heading text-sm uppercase tracking-widest">Overview</span>
                </div>
                <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-4">Designed for Maximum Throughput</h2>
                <div className="h-1 w-20 bg-primary mb-8" />
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  BSW Engineering delivers complete conveyor system solutions — from feasibility study and detailed design through to equipment supply, installation, and ongoing maintenance support. Our mechanical and structural engineers work alongside automation specialists to deliver fully integrated bulk handling systems.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  We supply and install idlers, pulleys, drive systems, belt cleaners, dust suppression, and structural support steelwork as a fully engineered package, reducing interface risks for our clients.
                </p>
                <div className="flex flex-wrap gap-3">
                  {["CEMA Standards", "ISO 5048", "AS 1337", "ISO 9001:2015", "NEMA MG1"].map((cert) => (
                    <span key={cert} className="px-3 py-1 bg-secondary border border-border rounded text-sm font-heading font-bold uppercase tracking-wide">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
              <div className="relative h-[440px] rounded-xl overflow-hidden border border-border">
                <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10" />
                <img src={DETAIL_IMG} alt="Conveyor system engineering" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* ── System Types ── */}
        <section className="py-24 bg-secondary">
          <div className="container">
            <div className="mb-16">
              <div className="inline-flex items-center gap-2 mb-4">
                <div className="h-px w-8 bg-primary" />
                <span className="text-primary font-heading text-sm uppercase tracking-widest">System Range</span>
              </div>
              <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-4">Conveyor Types & Configurations</h2>
              <div className="h-1 w-20 bg-primary" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {types.map((type, i) => (
                <div key={i} className="bg-background p-8 rounded-xl border border-border hover:border-primary/50 transition-all group">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <type.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-heading font-bold uppercase tracking-tight mb-3">{type.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{type.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Technical Specifications ── */}
        <section className="py-24 bg-background">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              <div>
                <div className="inline-flex items-center gap-2 mb-4">
                  <div className="h-px w-8 bg-primary" />
                  <span className="text-primary font-heading text-sm uppercase tracking-widest">Specifications</span>
                </div>
                <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-4">Technical Specifications</h2>
                <div className="h-1 w-20 bg-primary mb-10" />
                <div className="space-y-0 border border-border rounded-xl overflow-hidden">
                  {specs.map((spec, i) => (
                    <div key={i} className={`grid grid-cols-2 gap-4 px-6 py-4 ${i % 2 === 0 ? "bg-secondary" : "bg-background"}`}>
                      <span className="text-sm font-heading font-bold uppercase tracking-wide text-muted-foreground">{spec.label}</span>
                      <span className="text-sm font-medium text-foreground">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="inline-flex items-center gap-2 mb-4">
                  <div className="h-px w-8 bg-primary" />
                  <span className="text-primary font-heading text-sm uppercase tracking-widest">Scope of Supply</span>
                </div>
                <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-4">What We Deliver</h2>
                <div className="h-1 w-20 bg-primary mb-10" />
                <ul className="space-y-5">
                  {[
                    "Conceptual design, DEM simulation, and detailed engineering",
                    "Belt selection, idler and pulley sizing",
                    "Drive and gearbox selection and supply",
                    "Structural steelwork — walkways, stringers, supports",
                    "Dust suppression and belt cleaning systems",
                    "PLC automation and variable speed drive integration",
                    "Installation, commissioning, and operator training",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── Related Applications ── */}
        <section className="py-24 bg-secondary">
          <div className="container">
            <div className="mb-12">
              <div className="inline-flex items-center gap-2 mb-4">
                <div className="h-px w-8 bg-primary" />
                <span className="text-primary font-heading text-sm uppercase tracking-widest">Applications</span>
              </div>
              <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-4">Industries & Applications</h2>
              <div className="h-1 w-20 bg-primary" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {applications.map((app, i) => (
                <div key={i} className="bg-background p-6 rounded-xl border border-border hover:border-primary/40 transition-colors">
                  <div className="text-primary font-heading font-bold uppercase text-sm tracking-widest mb-2">{app.industry}</div>
                  <p className="text-muted-foreground text-sm">{app.use}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Related Products ── */}
        <section className="py-16 bg-background border-y border-border">
          <div className="container">
            <h3 className="text-sm font-heading font-bold uppercase tracking-widest text-muted-foreground mb-8">Related Products</h3>
            <div className="flex flex-wrap gap-4">
              {[
                { label: "Pressure Vessels", href: "/engineering/pressure-vessels" },
                { label: "Storage Tanks", href: "/engineering/storage-tanks" },
                { label: "Structural Steel", href: "/engineering/structural-steel" },
              ].map((rel) => (
                <Link key={rel.label} to={rel.href} className="flex items-center gap-2 px-5 py-3 bg-secondary border border-border rounded-lg hover:border-primary/50 text-sm font-heading font-bold uppercase tracking-wide transition-colors">
                  {rel.label} <ArrowRight className="h-4 w-4 text-primary" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── Contact CTA ── */}
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}
