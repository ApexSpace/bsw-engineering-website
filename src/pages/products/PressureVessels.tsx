import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight, Download, FileText, Shield, Gauge, Thermometer, Wrench, Factory, Settings } from "lucide-react";
import { Link } from "react-router-dom";
import { PageBanner } from "@/components/PageBanner";
import { CTASection } from "@/components/BottomSections";
const HERO_IMG = "/assets/385309e3-6b18-4219-9a70-4e298d322bd4.png";
const EXISTING_IMG = "/assets/4aeb43fd-ecd9-44ad-8299-7d8be70d59a6.png";

const specs = [
  { label: "Design Pressure", value: "Up to 3,000 PSI (207 bar)" },
  { label: "Design Temperature", value: "-196°C to +650°C" },
  { label: "Vessel Diameter", value: "300mm to 4,500mm" },
  { label: "Shell Length", value: "Up to 30 metres" },
  { label: "Material Options", value: "CS, SS, Duplex, Alloy, Clad" },
  { label: "Code Compliance", value: "ASME VIII Div.1 & Div.2, PED, AS1210" },
];

const types = [
  {
    icon: Gauge,
    title: "Process Vessels",
    desc: "Separators, absorbers, reactors, and flash drums designed for upstream and downstream oil & gas and chemical processing.",
    href: "/engineering/pressure-vessels/hp-5000-separator"
  },
  {
    icon: Thermometer,
    title: "Heat Exchangers",
    desc: "Shell-and-tube, plate, and fin-fan exchangers engineered for maximum thermal efficiency and long service life.",
  },
  {
    icon: Shield,
    title: "Pressure Accumulators",
    desc: "High-cycle hydraulic accumulators and surge dampeners for dynamic process and utility systems.",
  },
  {
    icon: Factory,
    title: "Reactor Vessels",
    desc: "Agitated and non-agitated reactors with internal heating/cooling coils for chemical and petrochemical applications.",
  },
  {
    icon: Settings,
    title: "Columns & Towers",
    desc: "Distillation, absorption, and stripping columns with structured or random packing and tray internals.",
  },
  {
    icon: Wrench,
    title: "Filter Vessels",
    desc: "Coalescer, separator, and basket filter vessels with quick-opening closures for filtration and phase separation.",
  },
];

const certifications = ["ASME U & U2 Stamp", "National Board R Stamp", "ISO 9001:2015", "PED 2014/68/EU", "AS 1210 (Australia)", "NORSOK M-101"];

const applications = [
  { industry: "Oil & Gas", use: "Separator vessels, scrubbers, knockout drums" },
  { industry: "Petrochemical", use: "Reactors, distillation columns, storage vessels" },
  { industry: "Mining & Minerals", use: "Leach vessels, flotation tanks, thickener tanks" },
  { industry: "Power Generation", use: "Deaerators, condensate receivers, pressure accumulators" },
  { industry: "Food & Beverage", use: "Hygienic pressure vessels, CIP tanks, pasteurisers" },
  { industry: "Water Treatment", use: "Pressure filters, ion exchange vessels, membrane housings" },
];

export default function PressureVessels() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* ── Hero ── */}
        <PageBanner
          title={<>Pressure <span className="text-primary">Vessels</span></>}
          description="ASME-certified pressure vessels engineered for extreme duty in oil & gas, petrochemical, mining, and power generation. Custom designed, fabricated, and tested in our certified facility."
          image={HERO_IMG}
          breadcrumbs={[
            { label: "Engineering", href: "/engineering" },
          { label: "Pressure Vessels" }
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
                  Engineered for Extreme Conditions
                </h2>
                <div className="h-1 w-20 bg-primary mb-8" />
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  BSW Engineering designs and fabricates pressure vessels to the most demanding international codes and client specifications. Every vessel passes rigorous in-house non-destructive testing and hydrostatic proof testing before leaving our facility.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  Our experienced engineering team handles the full scope from initial concept and detailed engineering through to fabrication, inspection, surface treatment, and delivery, including third-party witness inspection for critical projects.
                </p>
                <div className="flex flex-wrap gap-3">
                  {certifications.map((cert) => (
                    <span key={cert} className="px-3 py-1 bg-secondary border border-border rounded text-sm font-heading font-bold uppercase tracking-wide text-foreground">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
              <div className="relative h-[440px] rounded-xl overflow-hidden border border-border">
                <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10" />
                <img src={EXISTING_IMG} alt="Pressure vessel fabrication facility" className="w-full h-full object-cover" />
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
                <span className="text-primary font-heading text-sm uppercase tracking-widest">Product Range</span>
              </div>
              <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-4">Vessel Types & Configurations</h2>
              <div className="h-1 w-20 bg-primary" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {types.map((type, i) => {
                const CardWrapper = type.href ? Link : "div";
                return (
                  <CardWrapper key={i} to={type.href || ""} className="bg-background p-8 rounded-xl border border-border hover:border-primary/50 transition-all group block">
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                      <type.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-heading font-bold uppercase tracking-tight mb-3 group-hover:text-primary transition-colors">{type.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{type.desc}</p>
                    {type.href && (
                      <div className="mt-6 flex items-center gap-2 text-sm font-heading font-bold uppercase tracking-widest text-primary">
                        View Product <ArrowRight className="h-4 w-4" />
                      </div>
                    )}
                  </CardWrapper>
                );
              })}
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
                <p className="text-sm text-muted-foreground mt-4">
                  * Custom specifications available beyond listed ranges. Contact our engineering team to discuss your requirements.
                </p>
              </div>

              <div>
                <div className="inline-flex items-center gap-2 mb-4">
                  <div className="h-px w-8 bg-primary" />
                  <span className="text-primary font-heading text-sm uppercase tracking-widest">Quality Assurance</span>
                </div>
                <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-4">Inspection & Testing</h2>
                <div className="h-1 w-20 bg-primary mb-10" />
                <ul className="space-y-5">
                  {[
                    "Hydrostatic and pneumatic pressure testing",
                    "Radiographic testing (RT) and ultrasonic testing (UT)",
                    "Magnetic particle inspection (MPI)",
                    "Dye penetrant inspection (DPI)",
                    "Positive material identification (PMI)",
                    "Third-party witness inspection (Lloyd's, DNV, Bureau Veritas)",
                    "Full material traceability and documentation packages",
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
                { label: "Storage Tanks", href: "/engineering/storage-tanks" },
                { label: "Conveyor Systems", href: "/engineering/conveyor-systems" },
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
