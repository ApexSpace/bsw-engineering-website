"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { ReactLenis } from "lenis/react";
import { SubscribePopup } from "@/components/SubscribePopup";
import { ScrollToTop } from "@/components/ScrollToTop";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BackToTop } from "@/components/BackToTop";
import { CookieConsent } from "@/components/CookieConsent";
import { QuoteCartProvider } from "@/lib/quote-cart";
import { useState } from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <ReactLenis root>
      <QueryClientProvider client={queryClient}>
        <QuoteCartProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <SubscribePopup />
            <ScrollToTop />
            <ScrollProgress />
            <BackToTop />
            <CookieConsent />
            {children}
          </TooltipProvider>
        </QuoteCartProvider>
      </QueryClientProvider>
    </ReactLenis>
  );
}
