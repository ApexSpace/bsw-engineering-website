"use client";

import Link from "next/link";
import { Package } from "lucide-react";
import type { CatalogProduct } from "@/data/catalog/types";
import { getCategory, getSubcategory, productHrefFrom } from "@/lib/catalog";
import { AddToQuoteButton } from "./AddToQuoteButton";

type ProductCardProps = {
  product: CatalogProduct;
  showCategory?: boolean;
};

export function ProductCard({ product, showCategory = true }: ProductCardProps) {
  const href = productHrefFrom(product);
  const category = getCategory(product.categorySlug);
  const subcategory = getSubcategory(product.categorySlug, product.subcategorySlug)?.subcategory;

  return (
    <article className="group relative bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg hover:border-primary/40 transition-all flex flex-col">
      <Link href={href} className="flex flex-col flex-grow">
        <div className="aspect-[4/3] p-6 flex items-center justify-center bg-secondary/40">
          <Package className="h-14 w-14 text-muted-foreground/40 group-hover:text-primary/60 transition-colors" />
        </div>
        <div className="p-5 border-t border-border flex flex-col flex-grow gap-3">
          {showCategory ? (
            <div className="text-xs text-muted-foreground uppercase tracking-wider">
              {subcategory?.name || category?.name}
            </div>
          ) : null}
          {product.partNo ? (
            <div className="text-xs font-heading font-bold tracking-widest text-primary uppercase">
              {product.partNo}
            </div>
          ) : null}
          <h3 className="font-heading font-bold text-lg leading-snug line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          {product.description ? (
            <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
          ) : null}
        </div>
      </Link>

      <div className="absolute top-3 right-3 z-10">
        <AddToQuoteButton product={product} variant="icon" />
      </div>
    </article>
  );
}
