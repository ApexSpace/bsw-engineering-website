import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle2, FileText, ArrowRight, Download, Shield, Gauge, Settings, Factory } from "lucide-react";
import { Link } from "react-router-dom";
import { PageBanner } from "@/components/PageBanner";
import { CTASection } from "@/components/BottomSections";
const images = [
  "/assets/385309e3-6b18-4219-9a70-4e298d322bd4.png",
  "/assets/4aeb43fd-ecd9-44ad-8299-7d8be70d59a6.png",
  "/assets/6ebdef56-f3bc-4b76-8c52-dc1b81d4f256.png",
];

const specs = [
  { label: "Operating Pressure", value: "Up to 3,000 PSI (207 bar)" },
  { label: "Design Temperature", value: "-46°C to +350°C" },
  { label: "Vessel Diameter", value: "1,500mm to 3,500mm" },
  { label: "Material of Construction", value: "SA-516 Gr.70 N, Duplex SS 2205" },
  { label: "Corrosion Allowance", value: "3mm to 6mm" },
  { label: "Code Compliance", value: "ASME VIII Div.1, U-Stamp" },
  { label: "Dry Weight", value: "Approx. 18,500 kg" },
];

const applications = [
  { industry: "Upstream Oil & Gas", use: "Wellhead fluid separation and initial processing." },
  { industry: "Offshore Platforms", use: "Space-constrained, high-capacity 3-phase separation." },
  { industry: "Petrochemical", use: "Heavy phase liquid removal and gas scrubbing." },
];

export default function SingleProduct() {
  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* ── Hero ── */}
        <PageBanner
          title={<>HP-5000 <span className="text-primary">Separator</span></>}
          description="The HP-5000 is a heavy-duty 3-phase separator engineered for extreme wellhead conditions and high-capacity offshore processing. Designed to efficiently separate oil, gas, and water streams under pressures up to 3,000 PSI."
          image={images[0]}
          breadcrumbs={[
            { label: "Engineering", href: "/engineering" },
            { label: "Pressure Vessels", href: "/engineering/pressure-vessels" },
          { label: "HP-5000 Separator" }
          ]}
        />

        {/* ── Product Hero & Gallery ── */}
        <section className="py-16 lg:py-24 bg-background">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
              {/* Gallery */}
              <div className="flex flex-col gap-4">
                <div className="aspect-[4/3] bg-secondary rounded-xl overflow-hidden border border-border relative">
                  <img src={activeImage} alt="Product view" className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-background/90 backdrop-blur border border-border rounded text-xs font-heading font-bold uppercase tracking-wide text-foreground">
                      ASME U-Stamp Certified
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(img)}
                      className={`aspect-video rounded-lg border-2 transition-all overflow-hidden ${activeImage === img ? 'border-primary opacity-100' : 'border-transparent opacity-60 hover:opacity-100'}`}
                    >
                      <img src={img} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Product Info */}
              <div className="flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 mb-4">
                  <div className="h-px w-8 bg-primary" />
                  <span className="text-primary font-heading text-sm uppercase tracking-widest">Key Features</span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-heading font-bold uppercase tracking-tight mb-6">
                  Engineered for Performance
                </h2>


                <ul className="space-y-4 mb-10">
                  {[
                    "High-efficiency demisting internals for <0.1 US gal/MMSCF liquid carryover",
                    "Clad-steel construction options for highly sour (H2S) service",
                    "Integrated vortex breakers and weir plates",
                    "Fully automated level and pressure control instrumentation packages available"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-4">
                  <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-accent font-heading text-base tracking-wide uppercase px-8 h-14">
                    <Link to="/contact">Contact Sales</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="font-heading text-base tracking-wide uppercase px-8 h-14 border-border hover:bg-secondary">
                    <a href="/resources"><Download className="mr-2 h-4 w-4" /> Datasheet</a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Technical Overview & Specs ── */}
        <section className="py-24 bg-secondary border-y border-border">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Overview text */}
              <div>
                <div className="inline-flex items-center gap-2 mb-4">
                  <div className="h-px w-8 bg-primary" />
                  <span className="text-primary font-heading text-sm uppercase tracking-widest">Deep Dive</span>
                </div>
                <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-6">Technical Overview</h2>
                <div className="h-1 w-20 bg-primary mb-8" />
                
                <div className="prose prose-invert max-w-none text-muted-foreground">
                  <p className="text-lg leading-relaxed mb-6">
                    Designed for primary separation in upstream oil and gas facilities, the HP-5000 series handles high gas-oil ratios (GOR) and fluctuating flow regimes with exceptional stability. The internal configuration utilises a proprietary inlet diverter to absorb momentum and initiate bulk phase separation.
                  </p>
                  <p className="text-lg leading-relaxed mb-6">
                    The gravity settling section is sized to provide adequate residence time for water-oil separation, while the gas gravity section features a high-capacity mist extractor to ensure dry gas export. 
                  </p>
                  <p className="text-lg leading-relaxed">
                    Every vessel is fabricated in our ASME-certified facility and undergoes strict NDT, including 100% radiography on all pressure-retaining welds and extensive hydrostatic testing prior to dispatch.
                  </p>
                </div>
              </div>

              {/* Specs Table */}
              <div>
                <div className="inline-flex items-center gap-2 mb-4">
                  <div className="h-px w-8 bg-primary" />
                  <span className="text-primary font-heading text-sm uppercase tracking-widest">Data</span>
                </div>
                <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-6">Technical Specifications</h2>
                <div className="h-1 w-20 bg-primary mb-8" />
                
                <div className="border border-border rounded-xl overflow-hidden">
                  {specs.map((spec, i) => (
                    <div key={i} className={`grid grid-cols-2 gap-4 px-6 py-4 ${i % 2 === 0 ? "bg-background" : "bg-secondary"}`}>
                      <span className="text-sm font-heading font-bold uppercase tracking-wide text-muted-foreground">{spec.label}</span>
                      <span className="text-sm font-medium text-foreground">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Industry Applications ── */}
        <section className="py-24 bg-background">
          <div className="container">
            <div className="mb-12 max-w-2xl">
              <div className="inline-flex items-center gap-2 mb-4">
                <div className="h-px w-8 bg-primary" />
                <span className="text-primary font-heading text-sm uppercase tracking-widest">Use Cases</span>
              </div>
              <h2 className="text-4xl font-heading font-bold uppercase tracking-tight mb-4">Industry Applications</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {applications.map((app, i) => (
                <div key={i} className="bg-secondary p-8 rounded-xl border border-border text-center">
                  <Factory className="h-10 w-10 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-heading font-bold uppercase tracking-tight mb-3">{app.industry}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{app.use}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Related Products ── */}
        <section className="py-24 bg-secondary border-t border-border">
          <div className="container">
            <div className="mb-12">
              <h2 className="text-3xl font-heading font-bold uppercase tracking-tight mb-4">Related Products</h2>
              <div className="h-1 w-20 bg-primary" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: "Heat Exchangers", desc: "Shell-and-tube exchangers for thermal processing.", icon: Settings, href: "/engineering/pressure-vessels" },
                { title: "Storage Tanks", desc: "API 650 compliant bulk storage solutions.", icon: Shield, href: "/engineering/storage-tanks" },
                { title: "Filter Vessels", desc: "Coalescer and basket filter vessels.", icon: Gauge, href: "/engineering/pressure-vessels" },
              ].map((prod, i) => (
                <Link key={i} to={prod.href} className="bg-background p-6 rounded-xl border border-border hover:border-primary/50 transition-all group block">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <prod.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-heading font-bold uppercase tracking-tight group-hover:text-primary transition-colors">{prod.title}</h3>
                  </div>
                  <p className="text-muted-foreground text-sm mb-4">{prod.desc}</p>
                  <div className="flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-widest text-primary">
                    View Details <ArrowRight className="h-3 w-3" />
                  </div>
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
