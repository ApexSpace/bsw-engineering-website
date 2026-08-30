import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailView } from "@/components/catalog/ProductDetailView";
import {
  CATALOG_BANNER_IMAGE,
  CATALOG_BASE_PATH,
  catalogPageTitle,
  categoryHref,
  getCategory,
  getProduct,
  getProducts,
  getRelatedProducts,
  getSubcategory,
  subcategoryHref,
} from "@/lib/catalog";

type PageProps = {
  params: Promise<{ category: string; subcategory: string; slug: string }>;
};

export function generateStaticParams() {
  return getProducts().map((product) => ({
    category: product.categorySlug,
    subcategory: product.subcategorySlug,
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category, subcategory, slug } = await params;
  const product = getProduct(category, subcategory, slug);
  if (!product) return { title: catalogPageTitle("Products") };

  const titleParts = [product.partNo, product.name].filter(Boolean) as string[];
  return {
    title: catalogPageTitle(...titleParts),
    description: product.description || `Request a quote for ${product.name} from BSW Engineering.`,
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { category: categorySlug, subcategory: subcategorySlug, slug } = await params;
  const product = getProduct(categorySlug, subcategorySlug, slug);
  if (!product) notFound();

  const category = getCategory(product.categorySlug);
  const subcategory = getSubcategory(product.categorySlug, product.subcategorySlug)?.subcategory;

  return (
    <ProductDetailView
      product={product}
      categoryName={category?.name}
      subcategoryName={subcategory?.name}
      image={category?.image || CATALOG_BANNER_IMAGE}
      related={getRelatedProducts(product)}
      breadcrumbs={[
        { label: "Products", href: CATALOG_BASE_PATH },
        { label: category?.name || product.categorySlug, href: categoryHref(product.categorySlug) },
        {
          label: subcategory?.name || product.subcategorySlug,
          href: subcategoryHref(product.categorySlug, product.subcategorySlug),
        },
        { label: product.partNo || product.name },
      ]}
    />
  );
}
