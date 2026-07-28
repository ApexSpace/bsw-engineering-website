import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Engineering from "./pages/Engineering";
import Technology from "./pages/Technology";
import NotFound from "./pages/NotFound";
import Industries from "./pages/Industries";
import CaseStudies from "./pages/CaseStudies";
import Resources from "./pages/Resources";
// Engineering product category pages
import PressureVessels from "./pages/products/PressureVessels";
import StorageTanks from "./pages/products/StorageTanks";
import ConveyorSystems from "./pages/products/ConveyorSystems";
import StructuralSteel from "./pages/products/StructuralSteel";
// Technology service category pages
import WebDevelopment from "./pages/services/WebDevelopment";
import SoftwareQA from "./pages/services/SoftwareQA";
import ContentWriting from "./pages/services/ContentWriting";
import SEO from "./pages/services/SEO";
import GraphicDesigning from "./pages/services/GraphicDesigning";
import AppDevelopment from "./pages/services/AppDevelopment";
import SingleProduct from "./pages/products/SingleProduct";
import AllProducts from "./pages/products/AllProducts";
import EngineeringServices from "./pages/engineering/EngineeringServices";
import TechnologyServices from "./pages/technology/TechnologyServices";
import Contact from "./pages/Contact";
import Certifications from "./pages/Certifications";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import Testimonials from "./pages/Testimonials";
import { ScrollToTop } from "./components/ScrollToTop";
import { SubscribePopup } from "./components/SubscribePopup";
import { BackToTop } from "./components/BackToTop";
import { CookieConsent } from "./components/CookieConsent";
import { ScrollProgress } from "./components/ScrollProgress";

import { ReactLenis } from "lenis/react";

const queryClient = new QueryClient();

const App = () => (
  <ReactLenis root>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <SubscribePopup />
        <BrowserRouter>
          <ScrollToTop />
          <ScrollProgress />
          <BackToTop />
          <CookieConsent />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/engineering" element={<Engineering />} />
            <Route path="/technology" element={<Technology />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/resources" element={<Resources />} />
            {/* Engineering product category pages */}
            <Route path="/products" element={<AllProducts />} />
            <Route path="/engineering/pressure-vessels" element={<PressureVessels />} />
            <Route path="/engineering/pressure-vessels/hp-5000-separator" element={<SingleProduct />} />
            <Route path="/engineering/storage-tanks" element={<StorageTanks />} />
            <Route path="/engineering/conveyor-systems" element={<ConveyorSystems />} />
            <Route path="/engineering/structural-steel" element={<StructuralSteel />} />
            <Route path="/engineering/services" element={<EngineeringServices />} />
            {/* Technology service category pages */}
            <Route path="/technology/services" element={<TechnologyServices />} />
            <Route path="/technology/web-development" element={<WebDevelopment />} />
            <Route path="/technology/software-qa" element={<SoftwareQA />} />
            <Route path="/technology/content-writing" element={<ContentWriting />} />
            <Route path="/technology/seo" element={<SEO />} />
            <Route path="/technology/graphic-designing" element={<GraphicDesigning />} />
            <Route path="/technology/app-development" element={<AppDevelopment />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/certifications" element={<Certifications />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/testimonials" element={<Testimonials />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ReactLenis>
);

export default App;
