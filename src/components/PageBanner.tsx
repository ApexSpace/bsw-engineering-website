"use client";

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { motion } from "framer-motion";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  title: React.ReactNode;
  description: string;
  image: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageBanner({ title, description, image, breadcrumbs }: PageBannerProps) {
  return (
    <section className="relative pt-28 pb-24 bg-card border-b border-border overflow-hidden">
      {/* Subtle dark overlay base */}
      <div className="absolute inset-0 bg-card z-0" />

      {/* Right-side image */}
      <div className="absolute top-0 right-0 w-full lg:w-1/2 h-full z-0">
        {/* On mobile: full cover with heavy dark overlay */}
        <div className="absolute inset-0 bg-card/85 z-10 lg:hidden" />
        {/* On desktop: gradient left-fade from card color */}
        <div className="absolute inset-0 bg-gradient-to-r from-card via-card/70 to-transparent z-10 hidden lg:block" />
        {/* Top and bottom fades */}
        <div className="absolute inset-0 bg-gradient-to-b from-card/60 via-transparent to-card/40 z-10" />
        <img
          src={image}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="container relative z-20">
        {/* Breadcrumbs */}
        <motion.nav 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex items-center flex-wrap gap-y-1 text-sm font-medium text-muted-foreground mb-8" aria-label="Breadcrumb"
        >
          <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
            <Home className="h-3.5 w-3.5" />
            <span>Home</span>
          </Link>
          {breadcrumbs.map((crumb, index) => (
            <span key={index} className="flex items-center gap-1">
              <ChevronRight className="h-3.5 w-3.5 mx-1 text-muted-foreground/50" />
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-primary transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-foreground font-semibold">{crumb.label}</span>
              )}
            </span>
          ))}
        </motion.nav>

        <motion.div 
          className="max-w-2xl"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold uppercase tracking-tight mb-5 text-foreground leading-none">
            {title}
          </h1>
          <div className="h-1.5 w-20 bg-primary mb-7" />
          <p className="text-lg md:text-xl text-muted-foreground font-sans leading-relaxed">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
