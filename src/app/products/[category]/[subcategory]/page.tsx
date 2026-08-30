import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogListing } from "@/components/catalog/CatalogListing";
import {
  CATALOG_BASE_PATH,
  catalogPageTitle,
  categoryHref,
  getCategories,
  getProducts,
  getSubcategory,
  subcategoryFilterChips,
  subcategoryHref,
} from "@/lib/catalog";

type PageProps = {
  params: Promise<{ category: string; subcategory: string }>;
};

export function generateStaticParams() {
  return getCategories().flatMap((category) =>
    category.subcategories.map((subcategory) => ({
      category: category.slug,
      subcategory: subcategory.slug,
    }))
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category: categorySlug, subcategory: subcategorySlug } = await params;
  const match = getSubcategory(categorySlug, subcategorySlug);
  if (!match) return { title: catalogPageTitle("Products") };

  return {
    title: catalogPageTitle(match.subcategory.name, match.category.name),
    description: `Browse ${match.subcategory.name} in ${match.category.name} from BSW Engineering.`,
  };
}

export default async function SubcategoryPage({ params }: PageProps) {
  const { category: categorySlug, subcategory: subcategorySlug } = await params;
  const match = getSubcategory(categorySlug, subcategorySlug);
  if (!match) notFound();

  const { category, subcategory } = match;

  return (
    <CatalogListing
      title={subcategory.name}
      description={`Browse ${subcategory.name} products in ${category.name}. Add items to your quote cart.`}
      image={category.image}
      breadcrumbs={[
        { label: "Products", href: CATALOG_BASE_PATH },
        { label: category.name, href: categoryHref(category.slug) },
        { label: subcategory.name, href: subcategoryHref(category.slug, subcategory.slug) },
      ]}
      products={getProducts({
        categorySlug: category.slug,
        subcategorySlug: subcategory.slug,
      })}
      filters={subcategoryFilterChips(category, subcategory.slug)}
      showCategoryOnCards={false}
    />
  );
}
