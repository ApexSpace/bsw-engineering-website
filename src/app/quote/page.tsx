import type { Metadata } from "next";
import { QuoteRequestView } from "@/components/quote/QuoteRequestView";
import { catalogPageTitle } from "@/lib/catalog";

export const metadata: Metadata = {
  title: catalogPageTitle("Request a Quote"),
  description: "Submit a quote request for BSW Engineering catalogue products.",
};

export default function QuotePage() {
  return <QuoteRequestView />;
}
