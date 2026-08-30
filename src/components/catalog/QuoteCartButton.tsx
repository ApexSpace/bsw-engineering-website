"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { QUOTE_PATH } from "@/lib/catalog";
import { useQuoteCart } from "@/lib/quote-cart";
import { cn } from "@/lib/utils";

type QuoteCartButtonProps = {
  className?: string;
  onNavigate?: () => void;
};

export function QuoteCartButton({ className, onNavigate }: QuoteCartButtonProps) {
  const { count } = useQuoteCart();

  return (
    <Link
      href={QUOTE_PATH}
      onClick={onNavigate}
      className={cn(
        "relative inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-secondary transition-colors",
        className
      )}
      aria-label={count ? `Quote cart, ${count} items` : "Quote cart"}
    >
      <ShoppingCart className="h-5 w-5" />
      {count > 0 ? (
        <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-primary text-primary-foreground text-[11px] font-heading font-bold flex items-center justify-center">
          {count > 99 ? "99+" : count}
        </span>
      ) : null}
    </Link>
  );
}
