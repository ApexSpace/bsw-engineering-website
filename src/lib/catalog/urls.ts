import type { CatalogProduct } from "@/data/catalog/types";

export const CATALOG_BASE_PATH = "/products";
export const QUOTE_PATH = "/quote";
export const CATALOG_BANNER_IMAGE = "/assets/9bebd26e-eeae-46d3-9340-a391fba175c3.jpg";

export function categoryHref(categorySlug: string) {
  return `${CATALOG_BASE_PATH}/${categorySlug}`;
}

export function subcategoryHref(categorySlug: string, subcategorySlug: string) {
  return `${CATALOG_BASE_PATH}/${categorySlug}/${subcategorySlug}`;
}

export function productHref(
  categorySlug: string,
  subcategorySlug: string,
  productSlug: string
) {
  return `${CATALOG_BASE_PATH}/${categorySlug}/${subcategorySlug}/${productSlug}`;
}

export function productHrefFrom(product: CatalogProduct) {
  return productHref(product.categorySlug, product.subcategorySlug, product.slug);
}
