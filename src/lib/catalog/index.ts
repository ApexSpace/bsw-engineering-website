import catalogJson from "@/data/catalog/catalog.json";
import type {
  CatalogCategory,
  CatalogData,
  CatalogProduct,
  CatalogSubcategory,
} from "@/data/catalog/types";
import {
  CATALOG_BANNER_IMAGE,
  CATALOG_BASE_PATH,
  categoryHref,
  productHrefFrom,
  subcategoryHref,
} from "./urls";

export type { CatalogCategory, CatalogData, CatalogProduct, CatalogSubcategory };
export { slugify } from "./slug";
export {
  CATALOG_BANNER_IMAGE,
  CATALOG_BASE_PATH,
  QUOTE_PATH,
  categoryHref,
  productHref,
  productHrefFrom,
  subcategoryHref,
} from "./urls";

const catalog = catalogJson as CatalogData;

const categoryBySlug = new Map(catalog.categories.map((category) => [category.slug, category]));

const subcategoryByKey = new Map(
  catalog.categories.flatMap((category) =>
    category.subcategories.map((subcategory) => [
      `${category.slug}/${subcategory.slug}`,
      { category, subcategory },
    ])
  )
);

const productByPath = new Map(
  catalog.products.map((product) => [
    `${product.categorySlug}/${product.subcategorySlug}/${product.slug}`,
    product,
  ])
);

const productBySlug = new Map(catalog.products.map((product) => [product.slug, product]));

export function getCatalog(): CatalogData {
  return catalog;
}

export function getCategories(): CatalogCategory[] {
  return catalog.categories;
}

export function getCategory(slug: string): CatalogCategory | undefined {
  return categoryBySlug.get(slug);
}

export function getSubcategory(categorySlug: string, subcategorySlug: string) {
  return subcategoryByKey.get(`${categorySlug}/${subcategorySlug}`);
}

export function getProduct(
  categorySlug: string,
  subcategorySlug: string,
  slug: string
): CatalogProduct | undefined {
  return productByPath.get(`${categorySlug}/${subcategorySlug}/${slug}`);
}

export function getProductBySlug(slug: string): CatalogProduct | undefined {
  return productBySlug.get(slug);
}

export function getProducts(options?: {
  categorySlug?: string;
  subcategorySlug?: string;
}): CatalogProduct[] {
  const { categorySlug, subcategorySlug } = options ?? {};

  return catalog.products.filter((product) => {
    if (categorySlug && product.categorySlug !== categorySlug) return false;
    if (subcategorySlug && product.subcategorySlug !== subcategorySlug) return false;
    return true;
  });
}

export function getRelatedProducts(product: CatalogProduct, limit = 8): CatalogProduct[] {
  return getProducts({
    categorySlug: product.categorySlug,
    subcategorySlug: product.subcategorySlug,
  })
    .filter((item) => item.slug !== product.slug)
    .slice(0, limit);
}

export function searchProducts(products: CatalogProduct[], query: string): CatalogProduct[] {
  const term = query.trim().toLowerCase();
  if (!term) return products;

  return products.filter((product) => {
    const haystack = [product.partNo, product.name, product.description]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return haystack.includes(term);
  });
}

export function catalogPageTitle(...parts: string[]) {
  return `${parts.filter(Boolean).join(" — ")} | BSW Engineering`;
}

export function categoryImage(category?: CatalogCategory) {
  return category?.image || CATALOG_BANNER_IMAGE;
}

export function categoryFilterChips(activeSlug?: string) {
  return [
    {
      label: "All",
      href: CATALOG_BASE_PATH,
      active: !activeSlug,
    },
    ...getCategories().map((category) => ({
      label: category.name,
      href: categoryHref(category.slug),
      active: category.slug === activeSlug,
    })),
  ];
}

export function subcategoryFilterChips(category: CatalogCategory, activeSlug?: string) {
  return [
    {
      label: "All",
      href: categoryHref(category.slug),
      active: !activeSlug,
    },
    ...category.subcategories.map((subcategory) => ({
      label: subcategory.name,
      href: subcategoryHref(category.slug, subcategory.slug),
      active: subcategory.slug === activeSlug,
    })),
  ];
}

export function getCatalogNav() {
  return getCategories().map((category) => ({
    label: category.name,
    href: categoryHref(category.slug),
    description: category.description,
  }));
}

export function resolveProductContext(product: CatalogProduct) {
  const category = getCategory(product.categorySlug);
  const subcategory = getSubcategory(product.categorySlug, product.subcategorySlug)?.subcategory;

  return {
    category,
    subcategory,
    href: productHrefFrom(product),
    categoryHref: category ? categoryHref(category.slug) : undefined,
    subcategoryHref:
      category && subcategory ? subcategoryHref(category.slug, subcategory.slug) : undefined,
  };
}
