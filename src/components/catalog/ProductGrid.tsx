import type { CatalogProduct } from "@/data/catalog/types";
import { ProductCard } from "./ProductCard";

type ProductGridProps = {
  products: CatalogProduct[];
  showCategory?: boolean;
  emptyMessage?: string;
};

export function ProductGrid({
  products,
  showCategory = true,
  emptyMessage = "No products match your search.",
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="border border-dashed border-border rounded-xl p-12 text-center text-muted-foreground">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} showCategory={showCategory} />
      ))}
    </div>
  );
}
