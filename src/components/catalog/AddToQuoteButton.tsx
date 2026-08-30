"use client";

import { useState } from "react";
import type { MouseEvent } from "react";
import { Check, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import type { CatalogProduct } from "@/data/catalog/types";
import { useQuoteCart } from "@/lib/quote-cart";
import { cn } from "@/lib/utils";

type AddToQuoteButtonProps = {
  product: CatalogProduct;
  quantity?: number;
  size?: "default" | "sm" | "lg" | "icon";
  variant?: "default" | "icon";
  className?: string;
  fullWidth?: boolean;
};

export function AddToQuoteButton({
  product,
  quantity = 1,
  size,
  variant = "default",
  className,
  fullWidth,
}: AddToQuoteButtonProps) {
  const { addItem, getItem } = useQuoteCart();
  const [justAdded, setJustAdded] = useState(false);
  const inCart = Boolean(getItem(product.slug));
  const isIcon = variant === "icon";

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    addItem(product, quantity);
    setJustAdded(true);
    toast.success(`${product.partNo || product.name} added to quote`);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  const label = justAdded ? "Added to quote" : inCart ? "Add more to quote" : "Add to quote";

  return (
    <Button
      type="button"
      size={size ?? (isIcon ? "icon" : "default")}
      onClick={handleClick}
      aria-label={label}
      title={label}
      className={cn(
        "font-heading tracking-wide uppercase",
        fullWidth && "w-full",
        isIcon && "rounded-full shadow-md",
        className
      )}
    >
      {justAdded ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
      {isIcon ? null : justAdded ? "Added" : inCart ? "Add more" : "Add to quote"}
    </Button>
  );
}
