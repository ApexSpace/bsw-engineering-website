import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight, Download, FileText, Shield, Droplets, Layers, Wind, Flame, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import { PageBanner } from "@/components/PageBanner";
import { CTASection } from "@/components/BottomSections";
const HERO_IMG = "/assets/69f6ba4d-59cc-42e0-aff5-a28a1c748521.png";
const DETAIL_IMG = "/assets/385309e3-6b18-4219-9a70-4e298d322bd4.png";

const specs = [
  { label: "Tank Capacity", value: "500 litres to 50,000 m³" },
  { label: "Operating Pressure", value: "Atmospheric to 15 PSI (LPS)" },
  { label: "Tank Diameter", value: "1.0m to 30m" },
  { label: "Shell Height", value: "Up to 20 metres" },
  { label: "Material Options", value: "Carbon Steel, Stainless Steel, GRP, HDPE" },
  { label: "Code Compliance", value: "API 650, API 620, API 12F, AS1692" },
];

const types = [
  { icon: Droplets, title: "Fixed Roof Tanks", desc: "Cone or dome roof tanks for non-volatile liquids, water, diesel, and chemical storage with full corrosion protection." },
  { icon: Wind, title: "Floating Roof Tanks", desc: "External and internal floating roof tanks minimising vapour emissions for crude oil, refined products, and volatile chemicals." },
  { icon: Layers, title: "Elevated Storage Tanks", desc: "Elevated steel tanks for gravity-fed water supply, fire suppression systems, and process water distribution." },
  { icon: Flame, title: "Cryogenic Tanks", desc: "Vacuum-insulated double-wall cryogenic storage for LNG, LPG, liquid nitrogen, and liquid oxygen applications." },
  { icon: Shield, title: "Bunded Storage Systems", desc: "Single and double-wall bunded tanks with leak detection for hazardous chemical and fuel storage compliance." },
  { icon: Wrench, title: "GRP Fibre Tanks", desc: "Corrosion-resistant glass-reinforced plastic tanks ideal for aggressive chemicals, acids, and alkalis storage." },
];

const applications = [
  { industry: "Oil & Gas", use: "Crude oil, refined fuel products, produced water storage" },
  { industry: "Mining", use: "Process water, acid leach solution, reagent storage tanks" },
  { industry: "Water & Wastewater", use: "Potable water storage, chemical dosing, sludge holding tanks" },
  { industry: "Agriculture", use: "Fertiliser storage, irrigation water, crop chemical tanks" },
  { industry: "Petrochemical", use: "Solvent, feedstock, intermediate chemical bulk storage" },
  { industry: "Defence & Government", use: "Emergency fuel reserves, potable water, disaster relief storage" },
];

export default function StorageTanks() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* ── Hero ── */}
        <PageBanner
          title={<>Storage <span className="text-primary">Tanks</span></>}
          description="API 650 / API 620 compliant storage tanks for bulk liquids, chemicals, fuels, and cryogenic products. From small site tanks to large terminal tankage, BSW delivers quality at scale."
          image={HERO_IMG}
          breadcrumbs={[
            { label: "Engineering", href: "/engineering" },
          { label: "Storage Tanks" }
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
                <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-4">Built to Store, Built to Last</h2>
                <div className="h-1 w-20 bg-primary mb-8" />
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  BSW Engineering fabricates storage tanks to API, ASME, and site-specific standards for the oil & gas, mining, water, and chemical industries. Our in-house design team optimises each tank for structural integrity, capacity, and environmental compliance.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  From corrosion-resistant linings and cathodic protection to secondary containment bunding and venting systems, we integrate every engineering detail required for safe, long-life operation.
                </p>
                <div className="flex flex-wrap gap-3">
                  {["API 650", "API 620", "API 12F", "AS 1692", "ISO 9001:2015", "NFPA 30"].map((cert) => (
                    <span key={cert} className="px-3 py-1 bg-secondary border border-border rounded text-sm font-heading font-bold uppercase tracking-wide">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
              <div className="relative h-[440px] rounded-xl overflow-hidden border border-border">
                <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10" />
                <img src={DETAIL_IMG} alt="Storage tank construction" className="w-full h-full object-cover" />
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
              <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-4">Tank Types & Configurations</h2>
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
                  <span className="text-primary font-heading text-sm uppercase tracking-widest">Quality & Testing</span>
                </div>
                <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-4">Inspection & Testing</h2>
                <div className="h-1 w-20 bg-primary mb-10" />
                <ul className="space-y-5">
                  {[
                    "Hydrostatic water testing to API and client requirements",
                    "Holiday / spark testing for internal and external coatings",
                    "Weld inspection — visual, dye penetrant, and ultrasonic",
                    "Dimensional survey and settlement monitoring",
                    "Cathodic protection design and installation",
                    "Third-party certification inspection available",
                    "Full as-built documentation and material certificates",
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
