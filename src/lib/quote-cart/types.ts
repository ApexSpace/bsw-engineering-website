import type { CatalogProduct } from "@/data/catalog/types";
import { productHrefFrom } from "@/lib/catalog";

export type QuoteLine = {
  slug: string;
  partNo?: string;
  name: string;
  description: string;
  href: string;
  categorySlug: string;
  subcategorySlug: string;
  quantity: number;
  note?: string;
};

export function quoteLineFromProduct(product: CatalogProduct, quantity = 1): QuoteLine {
  return {
    slug: product.slug,
    partNo: product.partNo ?? undefined,
    name: product.name,
    description: product.description,
    href: productHrefFrom(product),
    categorySlug: product.categorySlug,
    subcategorySlug: product.subcategorySlug,
    quantity: Math.max(1, Math.floor(quantity)),
  };
}
