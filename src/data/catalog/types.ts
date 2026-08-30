export type CatalogSubcategory = {
  slug: string;
  name: string;
};

export type CatalogCategory = {
  slug: string;
  name: string;
  description: string;
  image: string;
  subcategories: CatalogSubcategory[];
};

export type CatalogProduct = {
  slug: string;
  partNo: string | null;
  name: string;
  description: string;
  categorySlug: string;
  subcategorySlug: string;
};

export type CatalogData = {
  categories: CatalogCategory[];
  products: CatalogProduct[];
};

export type CatalogBreadcrumb = {
  label: string;
  href?: string;
};
