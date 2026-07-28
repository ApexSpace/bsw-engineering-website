import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight, Download, FileText, HardHat, Building2, Grid2x2, Columns, Layers, Ruler } from "lucide-react";
import { Link } from "react-router-dom";
import { PageBanner } from "@/components/PageBanner";
import { CTASection } from "@/components/BottomSections";
const HERO_IMG = "/assets/6e727d23-b1b8-46fc-88bd-0d58b4913d07.png";
const DETAIL_IMG = "/assets/4aeb43fd-ecd9-44ad-8299-7d8be70d59a6.png";

const specs = [
  { label: "Structural Grade", value: "AS/NZS 3678, A36, A572, S275, S355" },
  { label: "Section Types", value: "UB, UC, RHS, SHS, CHS, Plate, Angle" },
  { label: "Maximum Span", value: "Up to 60 metres clear span" },
  { label: "Fabrication Tolerance", value: "AS 4100 / AISC 303" },
  { label: "Surface Treatment", value: "Blast, Prime, Paint, Hot-Dip Galvanised" },
  { label: "Code Compliance", value: "AS 4100, AISC 360, EN 1993 (Eurocode 3)" },
];

const types = [
  { icon: Building2, title: "Industrial Buildings", desc: "Clear-span portal frame and multi-bay structural steel buildings for manufacturing, warehouse, and processing facilities." },
  { icon: Columns, title: "Platform & Access", desc: "Elevated platforms, walkways, handrails, and access stairs engineered for safe industrial access." },
  { icon: Layers, title: "Pipe Racks & Supports", desc: "Multi-tier pipe racks, equipment skids, and mechanical support structures for plant and process installations." },
  { icon: Grid2x2, title: "Mezzanine Floors", desc: "Intermediate mezzanine floor structures increasing operational floor area within existing buildings." },
  { icon: HardHat, title: "Modular Skid Packages", desc: "Pre-fabricated and pre-assembled structural skid modules for rapid site installation and minimal civil works." },
  { icon: Ruler, title: "Mining Infrastructure", desc: "ROM pads, transfer towers, crusher frames, and plant structural steel for hard rock and open cut mining." },
];

const applications = [
  { industry: "Mining", use: "Crusher frames, transfer towers, conveyor gantries, ROM infrastructure" },
  { industry: "Oil & Gas", use: "Pipe racks, compressor shelters, wellhead platforms, module structures" },
  { industry: "Manufacturing", use: "Production bays, mezzanine floors, overhead crane runways, plant buildings" },
  { industry: "Ports & Logistics", use: "Loading structures, shed buildings, overhead walkways, equipment supports" },
  { industry: "Power Generation", use: "Turbine buildings, substation structures, cooling tower frameworks" },
  { industry: "Construction", use: "Commercial and industrial building framing, structural connections, stairs" },
];

export default function StructuralSteel() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>


        {/* ── Hero ── */}
        <PageBanner
          title={<>Structural <span className="text-primary">Steel</span></>}
          description="Custom-fabricated structural steelwork for industrial buildings, platforms, pipe racks, and modular skids. Precision-cut, welded, and treated in our fully equipped fabrication facility."
          image={HERO_IMG}
          breadcrumbs={[
            { label: "Engineering", href: "/engineering" },
          { label: "Structural Steel" }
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
                <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-4">
                  Fabricated Steel, Delivered to Specification
                </h2>
                <div className="h-1 w-20 bg-primary mb-8" />
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  BSW Engineering's structural steel division combines 3D modelling, precision CNC fabrication, and certified welding to deliver structural steel packages that arrive on site ready to erect. We operate advanced plasma and oxy-fuel cutting tables, press brakes, and drill lines capable of handling large-section steelwork.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  All structural work is designed and detailed using Tekla Structures, with full IFC model delivery and clash-free interface coordination with other disciplines.
                </p>
                <div className="flex flex-wrap gap-3">
                  {["AS 4100", "AISC 360", "Eurocode 3", "ISO 9001:2015", "AS/NZS 1554 Weld Certified"].map((cert) => (
                    <span key={cert} className="px-3 py-1 bg-secondary border border-border rounded text-sm font-heading font-bold uppercase tracking-wide">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
              <div className="relative h-[440px] rounded-xl overflow-hidden border border-border">
                <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10" />
                <img src={DETAIL_IMG} alt="Structural steel workshop" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* ── Product Types ── */}
        <section className="py-24 bg-secondary">
          <div className="container">
            <div className="mb-16">
              <div className="inline-flex items-center gap-2 mb-4">
                <div className="h-px w-8 bg-primary" />
                <span className="text-primary font-heading text-sm uppercase tracking-widest">Structural Products</span>
              </div>
              <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-4">Steel Product Range</h2>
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
                  <span className="text-primary font-heading text-sm uppercase tracking-widest">Fabrication Process</span>
                </div>
                <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-4">Our Process</h2>
                <div className="h-1 w-20 bg-primary mb-10" />
                <ul className="space-y-5">
                  {[
                    "3D modelling in Tekla Structures with IFC delivery",
                    "Automated CNC plasma and oxy-fuel cutting",
                    "SAW, MIG/MAG, and FCAW certified welding",
                    "Press brake and rolling for plates and sections",
                    "Shot blast and multi-coat paint system application",
                    "Dimensional and weld inspection before dispatch",
                    "Bundled and marked for site erection sequence",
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
                { label: "Conveyor Systems", href: "/engineering/conveyor-systems" },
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
