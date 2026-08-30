"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CTASection } from "@/components/BottomSections";
import type { ReactNode } from "react";

type SiteShellProps = {
  children: ReactNode;
  showCta?: boolean;
};

export function SiteShell({ children, showCta = true }: SiteShellProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-grow">{children}</main>
      {showCta ? <CTASection /> : null}
      <Footer />
    </div>
  );
}
