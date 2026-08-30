"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Search } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { SiteShell } from "@/components/SiteShell";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { CatalogBreadcrumb, CatalogProduct } from "@/data/catalog/types";
import { searchProducts } from "@/lib/catalog";
import { CatalogFilterBar, type FilterChip } from "./CatalogFilterBar";
import { ProductGrid } from "./ProductGrid";

const PAGE_SIZE = 24;

type CatalogListingProps = {
  title: ReactNode;
  description: string;
  image: string;
  breadcrumbs: CatalogBreadcrumb[];
  products: CatalogProduct[];
  filters?: FilterChip[];
  showCategoryOnCards?: boolean;
  searchPlaceholder?: string;
};

export function CatalogListing({
  title,
  description,
  image,
  breadcrumbs,
  products,
  filters,
  showCategoryOnCards = true,
  searchPlaceholder = "Search by part number or name",
}: CatalogListingProps) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => searchProducts(products, query), [products, query]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const handleQuery = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  return (
    <SiteShell>
      <PageBanner title={title} description={description} image={image} breadcrumbs={breadcrumbs} />

      <section className="py-16 bg-background">
        <div className="container space-y-10">
          {filters?.length ? <CatalogFilterBar items={filters} /> : null}

          <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {visible.length} of {filtered.length} products
              {query.trim() ? ` for “${query.trim()}”` : ""}
            </p>
            <div className="relative w-full md:max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={(event) => handleQuery(event.target.value)}
                placeholder={searchPlaceholder}
                className="pl-9 bg-card"
              />
            </div>
          </div>

          <ProductGrid products={visible} showCategory={showCategoryOnCards} />

          {pageCount > 1 ? (
            <div className="flex items-center justify-center gap-2">
              <Button
                variant="outline"
                disabled={currentPage <= 1}
                onClick={() => setPage((value) => Math.max(1, value - 1))}
              >
                Previous
              </Button>
              <span className="text-sm text-muted-foreground px-3">
                Page {currentPage} of {pageCount}
              </span>
              <Button
                variant="outline"
                disabled={currentPage >= pageCount}
                onClick={() => setPage((value) => Math.min(pageCount, value + 1))}
              >
                Next
              </Button>
            </div>
          ) : null}
        </div>
      </section>
    </SiteShell>
  );
}
