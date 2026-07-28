import { useState } from "react";
import { Link } from "react-router-dom";
import { PageBanner } from "@/components/PageBanner";
import { CTASection } from "@/components/BottomSections";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";

const products = [
  { name: "CABLE ENTRY FRAMES", category: "icokate", image: "/assets/products/2017-12-1.png" },
  { name: "CABLE ENTRY PLATES", category: "icokate", image: "/assets/products/2017-12-2.png" },
  { name: "CABLE GLANDS", category: "icokate", image: "/assets/products/2017-12-3.png" },
  { name: "SPLIT CABLE GLANDS", category: "icokate", image: "/assets/products/2017-12-4.png" },
  { name: "SELOS WT", category: "Wieland", image: "/assets/products/2017-12-5.png" },
  { name: "IP 67 INDUSTRIAL PLUGS", category: "TF kable", image: "/assets/products/2017-12-c.png" },
  { name: "IP 67 INDUSTRIAL PLUGS & SOCKETS", category: "Mennekes", image: "/assets/products/2017-12-d.png" },
  { name: "NOARK FUSE CARRIERS", category: "Noark", image: "/assets/products/2023-02-3r.png" },
  { name: "GPV SERIES FUSES", category: "Noark", image: "/assets/products/2023-02-gj.png" },
  { name: "TOOLING", category: "Staubli", image: "/assets/products/2017-12-bv.png" },
  { name: "SAFETY LOCK CLIP MC4", category: "Staubli", image: "/assets/products/2017-12-47.png" },
  { name: "NH FUSE SWITCH DISCONNECTORS", category: "Noark", image: "/assets/products/2023-02-j-1.png" },
  { name: "HIGH CURRENT, NON-POLARISED", category: "Noark", image: "/assets/products/2023-02-u-1.png" },
  { name: "PLUGS & SOCKETS", category: "Mennekes", image: "/assets/products/2017-12-a.png" },
  { name: "SOCKETS", category: "Mennekes", image: "/assets/products/2017-12-b.png" },
  { name: "SELOS WKN", category: "Wieland", image: "/assets/products/2017-12-13.png" },
  { name: "SELOS WK/WKN/WT", category: "Wieland", image: "/assets/products/2017-12-11.png" },
  { name: "MC4 SEALING CAPS", category: "Staubli", image: "/assets/products/2017-12-45.png" },
  { name: "OPEN END SPANNER (PAIR)", category: "Staubli", image: "/assets/products/2017-12-hn.png" },
  { name: "RALOS INST TO AS/NZS 3808", category: "Ralos", image: "/assets/products/2017-12-r3.png" },
  { name: "MINING CABLE", category: "TF kable", image: "/assets/products/2017-12-0.png" },
  { name: "FIRE RATED CABLE", category: "TF kable", image: "/assets/products/2017-12-fd.png" },
  { name: "POWER CABLE", category: "TF kable", image: "/assets/products/2017-12-35.png" },
  { name: "RALOS INST TO AS/NZS 3808 High temp", category: "Ralos", image: "/assets/products/2017-12-r4.png" },
  { name: "3.3KV 110O SINGLE CORE SD", category: "Ralos", image: "/assets/products/2017-12-r2.png" },
  { name: "H07RN-F SINGLE CORE", category: "Ralos", image: "/assets/products/2017-12-r1.png" }
];

const categories = ["All", "Wieland", "TF kable", "Staubli", "Ralos", "Noark", "Mennekes", "icokate"];

export default function AllProducts() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <PageBanner 
          title="Our Products" 
          description="BSW are your packaged solution provider of quality electrical products and services to the electrical industry."
          image="/assets/9bebd26e-eeae-46d3-9340-a391fba175c3.jpg"
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }]}
        />

        <section className="py-16 bg-background">
          <div className="container">
            {/* Filters */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-2 text-sm font-bold uppercase tracking-wider transition-colors ${
                    activeCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-foreground hover:bg-primary/10 hover:text-primary"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {filteredProducts.map((product, idx) => (
                <Link key={idx} to="/engineering/pressure-vessels/hp-5000-separator" className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all flex flex-col">
                  <div className="aspect-square p-6 flex items-center justify-center bg-white">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 border-t border-border flex flex-col flex-grow">
                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">{product.category}</div>
                    <h3 className="font-heading font-bold text-lg mb-4 line-clamp-2">{product.name}</h3>
                    <div className="mt-auto">
                      <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors">
                        View Details
                      </Button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      
      <Footer />
    </div>
  );
}
