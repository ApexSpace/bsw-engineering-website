"use client";

import { useState } from "react";
import Link from "next/link";
import { Package } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { SiteShell } from "@/components/SiteShell";
import { Label } from "@/components/ui/label";
import type { CatalogBreadcrumb, CatalogProduct } from "@/data/catalog/types";
import { AddToQuoteButton } from "./AddToQuoteButton";
import { ProductGrid } from "./ProductGrid";
import { QuantityStepper } from "./QuantityStepper";

type ProductDetailViewProps = {
  product: CatalogProduct;
  categoryName?: string;
  subcategoryName?: string;
  breadcrumbs: CatalogBreadcrumb[];
  related: CatalogProduct[];
  image: string;
};

export function ProductDetailView({
  product,
  categoryName,
  subcategoryName,
  breadcrumbs,
  related,
  image,
}: ProductDetailViewProps) {
  const [quantity, setQuantity] = useState(1);

  return (
    <SiteShell>
      <PageBanner
        title={product.name}
        description={product.description || "Request a quote for this BSW catalogue product."}
        image={image}
        breadcrumbs={breadcrumbs}
      />

      <section className="py-16 lg:py-24 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div className="aspect-[4/3] bg-secondary rounded-xl border border-border flex items-center justify-center">
              <Package className="h-24 w-24 text-muted-foreground/30" />
            </div>

            <div className="flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 mb-4">
                <div className="h-px w-8 bg-primary" />
                <span className="text-primary font-heading text-sm uppercase tracking-widest">
                  {subcategoryName || categoryName || "Catalogue"}
                </span>
              </div>

              {product.partNo ? (
                <p className="text-sm font-heading font-bold tracking-widest uppercase text-muted-foreground mb-3">
                  Part {product.partNo}
                </p>
              ) : null}

              <h2 className="text-3xl lg:text-4xl font-heading font-bold uppercase tracking-tight mb-6">
                {product.name}
              </h2>

              {product.description ? (
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  {product.description}
                </p>
              ) : null}

              <div className="flex flex-col sm:flex-row sm:items-end gap-4 mb-8">
                <div className="space-y-2">
                  <Label htmlFor="quote-qty">Quantity</Label>
                  <QuantityStepper id="quote-qty" value={quantity} onChange={setQuantity} />
                </div>
                <AddToQuoteButton product={product} quantity={quantity} size="lg" className="h-10 sm:h-10 px-8" />
              </div>

              <p className="text-sm text-muted-foreground">
                Add items to your quote request, then submit your details on the{" "}
                <Link href="/quote" className="text-primary font-medium hover:underline">
                  quote cart
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="py-16 bg-secondary border-t border-border">
          <div className="container">
            <div className="mb-10">
              <h2 className="text-3xl font-heading font-bold uppercase tracking-tight mb-4">
                Related products
              </h2>
              <div className="h-1 w-20 bg-primary" />
            </div>
            <ProductGrid products={related} showCategory={false} />
          </div>
        </section>
      ) : null}
    </SiteShell>
  );
}
