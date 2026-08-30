"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

export type FilterChip = {
  label: string;
  href: string;
  active?: boolean;
};

type CatalogFilterBarProps = {
  items: FilterChip[];
  className?: string;
};

export function CatalogFilterBar({ items, className }: CatalogFilterBarProps) {
  if (items.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap items-center justify-center gap-2", className)}>
      {items.map((item) => (
        <Link
          key={item.href + item.label}
          href={item.href}
          className={cn(
            "px-5 py-2 text-sm font-bold uppercase tracking-wider transition-colors rounded-sm",
            item.active
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-foreground hover:bg-primary/10 hover:text-primary"
          )}
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}
