import type { Metadata } from "next";
import { CatalogListing } from "@/components/catalog/CatalogListing";
import {
  CATALOG_BANNER_IMAGE,
  catalogPageTitle,
  categoryFilterChips,
  getProducts,
} from "@/lib/catalog";

export const metadata: Metadata = {
  title: catalogPageTitle("Products"),
  description:
    "Browse BSW Engineering electrical and industrial products and add items to a quote request.",
};

export default function ProductsPage() {
  return (
    <CatalogListing
      title="Our Products"
      description="Quality electrical products and industrial supplies. Add items to your quote cart and send your requirements to the BSW sales team."
      image={CATALOG_BANNER_IMAGE}
      breadcrumbs={[{ label: "Products" }]}
      products={getProducts()}
      filters={categoryFilterChips()}
    />
  );
}
