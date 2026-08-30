import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogListing } from "@/components/catalog/CatalogListing";
import {
  CATALOG_BASE_PATH,
  catalogPageTitle,
  categoryHref,
  getCategory,
  getCategories,
  getProducts,
  subcategoryFilterChips,
} from "@/lib/catalog";

type PageProps = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return getCategories().map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = getCategory(categorySlug);
  if (!category) return { title: catalogPageTitle("Products") };

  return {
    title: catalogPageTitle(category.name),
    description: category.description,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category: categorySlug } = await params;
  const category = getCategory(categorySlug);
  if (!category) notFound();

  return (
    <CatalogListing
      title={category.name}
      description={category.description}
      image={category.image}
      breadcrumbs={[
        { label: "Products", href: CATALOG_BASE_PATH },
        { label: category.name, href: categoryHref(category.slug) },
      ]}
      products={getProducts({ categorySlug: category.slug })}
      filters={subcategoryFilterChips(category)}
      showCategoryOnCards={false}
    />
  );
}
