import { Check, Plus, Star } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";

import { PillButton } from "@/components/pill-button";
import type { OfficePackage, Product } from "@/lib/catalog";
import { formatPrice } from "@/lib/pricing";
import { addToCart } from "@/lib/store";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex flex-col rounded-3xl bg-card p-4 shadow-soft transition-transform duration-100 hover:-translate-y-[3px]">
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        width={640}
        height={480}
        className="mb-3 aspect-[4/3] w-full rounded-2xl bg-muted object-cover"
      />
      <h3 className="mb-0.5 text-base font-semibold">{product.name}</h3>
      <p className="mb-2 text-xs text-muted-foreground">{product.desc}</p>
      <div className="mt-auto flex items-center justify-between pt-2">
        <div>
          <div className="text-[1.1rem] font-bold text-primary">{formatPrice(product.price)}</div>
          <div className="flex items-center gap-1 text-xs text-star">
            <Star className="size-3 fill-current" aria-hidden />
            <span>{product.rating.toFixed(1)}</span>
          </div>
        </div>
        <button
          type="button"
          aria-label={`Add ${product.name} to cart`}
          onClick={() => {
            addToCart(product.id);
            toast.success(`${product.name} added to cart`);
          }}
          className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-orange text-orange-foreground transition-colors hover:bg-orange-hover"
        >
          <Plus className="size-4" aria-hidden />
        </button>
      </div>
    </article>
  );
}

export function PackageCard({ pkg, detailed = false }: { pkg: OfficePackage; detailed?: boolean }) {
  return (
    <article className="flex flex-col justify-between rounded-3xl bg-card p-6 shadow-soft">
      <div>
        <span className="rounded-full bg-sand px-2.5 py-1 text-[0.7rem] font-semibold tracking-wide text-primary uppercase">
          Serves {pkg.serves}
        </span>
        <h3 className="mt-3 mb-2 text-[1.2rem] font-bold text-primary">{pkg.name}</h3>
        <p className="text-sm text-body">{pkg.desc}</p>
        {detailed && (
          <ul className="mt-3 space-y-1.5 text-sm text-body">
            {pkg.includes.map((line) => (
              <li key={line} className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div>
        <div className="my-3 text-[1.3rem] font-bold text-orange">{formatPrice(pkg.price)}</div>
        <div className="flex flex-wrap gap-2">
          <PillButton
            variant="orange"
            size="small"
            onClick={() => {
              addToCart(pkg.id);
              toast.success(`${pkg.name} added to cart`);
            }}
          >
            Add to cart
          </PillButton>
          {!detailed && (
            <PillButton asChild variant="secondary" size="small">
              <Link to="/packages">Details</Link>
            </PillButton>
          )}
        </div>
      </div>
    </article>
  );
}
