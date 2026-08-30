"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState, useEffect } from "react";
import { ChevronDown, Factory, Droplets, Cog, HardHat, Cpu, MonitorSmartphone, Wifi, BarChart3, Menu, X, Wrench, Package } from "lucide-react";
import { QuoteCartButton } from "@/components/catalog/QuoteCartButton";
import { CATALOG_BASE_PATH, getCatalogNav, QUOTE_PATH } from "@/lib/catalog";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const catalogNav = getCatalogNav();

const engineeringProducts = [
  { label: "Pressure Vessels", href: "/engineering/pressure-vessels", icon: Factory, desc: "ASME certified vessels engineered for high-pressure applications." },
  { label: "Storage Tanks", href: "/engineering/storage-tanks", icon: Droplets, desc: "Custom-built storage solutions for various industrial liquids." },
  { label: "Conveyor Systems", href: "/engineering/conveyor-systems", icon: Cog, desc: "Heavy-duty material handling systems for mining and manufacturing." },
  { label: "Structural Steel", href: "/engineering/structural-steel", icon: HardHat, desc: "Precision fabricated steel structures for industrial facilities." },
  { label: "Engineering Services", href: "/engineering/services", icon: Wrench, desc: "Comprehensive engineering support and maintenance services." },
];

const technologyServices = [
  { label: "Technology Services", href: "/technology/services", icon: MonitorSmartphone, desc: "Explore all our digital transformation solutions." },
  { label: "Web Development", href: "/technology/web-development", icon: Cpu, desc: "Custom, responsive web applications tailored to your business." },
  { label: "Software Quality Insure", href: "/technology/software-qa", icon: MonitorSmartphone, desc: "Rigorous testing and QA to guarantee flawless software." },
  { label: "Content Writing", href: "/technology/content-writing", icon: Wifi, desc: "Professional technical and marketing content creation." },
  { label: "S.E.O", href: "/technology/seo", icon: BarChart3, desc: "Data-driven search engine optimization to boost visibility." },
  { label: "Graphic Designing", href: "/technology/graphic-designing", icon: MonitorSmartphone, desc: "Creative visual solutions for your industrial brand." },
  { label: "App Development", href: "/technology/app-development", icon: MonitorSmartphone, desc: "Innovative mobile applications for iOS and Android." },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsExpanded, setProductsExpanded] = useState(false);
  const [engExpanded, setEngExpanded] = useState(false);
  const [techExpanded, setTechExpanded] = useState(false);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2" onClick={() => setMobileOpen(false)}>
          <img
            src="/assets/logo/bsw-logo.png"
            alt="BSW Engineering Logo"
            className="h-12 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          <NavigationMenu>
            <NavigationMenuList className="gap-2">
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent data-[active]:bg-transparent hover:text-primary px-2 text-sm font-medium transition-colors">
                  Products
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[600px] p-6 grid grid-cols-2 gap-4">
                    <NavigationMenuLink asChild>
                      <Link
                        href={CATALOG_BASE_PATH}
                        className="flex gap-4 p-3 hover:bg-secondary rounded-lg transition-colors group"
                      >
                        <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                          <Package className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                            All Products
                          </div>
                          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                            Browse the full BSW electrical and industrial catalogue.
                          </p>
                        </div>
                      </Link>
                    </NavigationMenuLink>
                    {catalogNav.map((item) => (
                      <NavigationMenuLink asChild key={item.href}>
                        <Link
                          href={item.href}
                          className="flex gap-4 p-3 hover:bg-secondary rounded-lg transition-colors group"
                        >
                          <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                            <Package className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                              {item.label}
                            </div>
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                              {item.description}
                            </p>
                          </div>
                        </Link>
                      </NavigationMenuLink>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent data-[active]:bg-transparent hover:text-primary px-2 text-sm font-medium transition-colors">
                  Engineering Solutions
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[600px] p-6 grid grid-cols-2 gap-4">
                    {engineeringProducts.map((item) => (
                      <NavigationMenuLink asChild key={item.href}>
                        <Link
                          href={item.href}
                          className="flex gap-4 p-3 hover:bg-secondary rounded-lg transition-colors group"
                        >
                          <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                            <item.icon className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                              {item.label}
                            </div>
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                              {item.desc}
                            </p>
                          </div>
                        </Link>
                      </NavigationMenuLink>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent data-[active]:bg-transparent hover:text-primary px-2 text-sm font-medium transition-colors">
                  Technology Solutions
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[600px] p-6 grid grid-cols-2 gap-4">
                    {technologyServices.map((item) => (
                      <NavigationMenuLink asChild key={item.href}>
                        <Link
                          href={item.href}
                          className="flex gap-4 p-3 hover:bg-secondary rounded-lg transition-colors group"
                        >
                          <div className="w-10 h-10 rounded bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                            <item.icon className="h-5 w-5 text-accent" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-foreground group-hover:text-accent transition-colors">
                              {item.label}
                            </div>
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                              {item.desc}
                            </p>
                          </div>
                        </Link>
                      </NavigationMenuLink>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <Link href="/industries" className="transition-colors hover:text-primary">Industries</Link>
          <Link href="/case-studies" className="transition-colors hover:text-primary">Case Studies</Link>
          <Link href="/resources" className="transition-colors hover:text-primary">Resources</Link>
          <Link href="/about" className="transition-colors hover:text-primary">About</Link>
          <Link href="/contact" className="transition-colors hover:text-primary">Contact</Link>
        </nav>

        <div className="flex items-center gap-2 md:gap-4">
          <QuoteCartButton />
          <Link href="/contact">
            <Button className="hidden md:inline-flex bg-accent text-primary-foreground font-heading tracking-wide uppercase">
              Contact BSW
            </Button>
          </Link>
          {/* Mobile menu toggle */}
          <button
            className="lg:hidden p-2 rounded-md hover:bg-secondary transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-background h-[calc(100vh-5rem)] overflow-y-auto">
          <div className="container py-4 flex flex-col gap-1">
            <Link href="/" className="px-3 py-3 rounded-lg hover:bg-secondary text-sm font-medium" onClick={() => setMobileOpen(false)}>Home</Link>
            <div>
              <button
                onClick={() => setProductsExpanded(!productsExpanded)}
                className="w-full flex items-center justify-between px-3 py-3 rounded-lg hover:bg-secondary text-sm font-medium"
              >
                Products
                <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${productsExpanded ? "rotate-180" : ""}`} />
              </button>
              {productsExpanded && (
                <div className="flex flex-col gap-1 pl-4 mt-1 mb-2">
                  <Link href={CATALOG_BASE_PATH} className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary text-sm" onClick={() => setMobileOpen(false)}>
                    <Package className="h-4 w-4 text-primary" />
                    All Products
                  </Link>
                  {catalogNav.map((item) => (
                    <Link key={item.href} href={item.href} className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary text-sm" onClick={() => setMobileOpen(false)}>
                      <Package className="h-4 w-4 text-primary" />
                      {item.label}
                    </Link>
                  ))}
                  <Link href={QUOTE_PATH} className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary text-sm" onClick={() => setMobileOpen(false)}>
                    <Package className="h-4 w-4 text-primary" />
                    Request a Quote
                  </Link>
                </div>
              )}
            </div>
            <div>
              <button 
                onClick={() => setEngExpanded(!engExpanded)}
                className="w-full flex items-center justify-between px-3 py-3 rounded-lg hover:bg-secondary text-sm font-medium"
              >
                Engineering Solutions
                <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${engExpanded ? "rotate-180" : ""}`} />
              </button>
              {engExpanded && (
                <div className="flex flex-col gap-1 pl-4 mt-1 mb-2">
                  {engineeringProducts.map((item) => (
                    <Link key={item.href} href={item.href} className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary text-sm" onClick={() => setMobileOpen(false)}>
                      <item.icon className="h-4 w-4 text-primary" />
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <div>
              <button 
                onClick={() => setTechExpanded(!techExpanded)}
                className="w-full flex items-center justify-between px-3 py-3 rounded-lg hover:bg-secondary text-sm font-medium"
              >
                Technology Solutions
                <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${techExpanded ? "rotate-180" : ""}`} />
              </button>
              {techExpanded && (
                <div className="flex flex-col gap-1 pl-4 mt-1 mb-2">
                  {technologyServices.map((item) => (
                    <Link key={item.href} href={item.href} className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary text-sm" onClick={() => setMobileOpen(false)}>
                      <item.icon className="h-4 w-4 text-primary" />
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link href="/industries" className="px-3 py-3 rounded-lg hover:bg-secondary text-sm font-medium" onClick={() => setMobileOpen(false)}>Industries</Link>
            <Link href="/case-studies" className="px-3 py-3 rounded-lg hover:bg-secondary text-sm font-medium" onClick={() => setMobileOpen(false)}>Case Studies</Link>
            <Link href="/resources" className="px-3 py-3 rounded-lg hover:bg-secondary text-sm font-medium" onClick={() => setMobileOpen(false)}>Resources</Link>
            <Link href="/about" className="px-3 py-3 rounded-lg hover:bg-secondary text-sm font-medium" onClick={() => setMobileOpen(false)}>About</Link>
            <Link href="/contact" className="px-3 py-3 rounded-lg hover:bg-secondary text-sm font-medium" onClick={() => setMobileOpen(false)}>Contact</Link>
            <div className="px-3 pt-3">
              <Link href="/contact" className="w-full block" onClick={() => setMobileOpen(false)}>
                <Button className="w-full bg-accent text-primary-foreground font-heading tracking-wide uppercase">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
