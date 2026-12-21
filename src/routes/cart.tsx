import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

import { PillButton } from "@/components/pill-button";
import { formatPrice } from "@/lib/pricing";
import { seo } from "@/lib/seo";
import { cartLines, cartSubtotal, setQty, useStore } from "@/lib/store";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: seo("Your cart · Brew & Co", "Review the coffee, snacks and packages in your cart before checkout."),
  }),
  component: CartPage,
});

const qtyBtn =
  "flex size-8 cursor-pointer items-center justify-center rounded-full bg-sand text-primary hover:bg-sand-deep";

function CartPage() {
  const { cart } = useStore();
  const lines = cartLines(cart);

  return (
    <div>
      <h1 className="mb-4 text-[1.8rem]">Your cart</h1>
      {lines.length === 0 ? (
        <div className="rounded-[20px] bg-card p-8 text-center shadow-soft">
          <ShoppingBag className="mx-auto mb-3 size-10 text-tan" aria-hidden />
          <p className="mb-4 text-body">Your cart is empty.</p>
          <PillButton asChild>
            <Link to="/menu">Browse the menu</Link>
          </PillButton>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-[1fr_0.8fr]">
          <ul className="flex flex-col gap-3">
            {lines.map((l) => (
              <li
                key={l.id}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl bg-card p-4 shadow-soft"
              >
                <div className="min-w-0">
                  <div className="truncate font-semibold">{l.name}</div>
                  <div className="text-sm text-muted-foreground">{formatPrice(l.price)} each</div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button type="button" className={qtyBtn} aria-label={`Remove one ${l.name}`} onClick={() => setQty(l.id, l.qty - 1)}>
                    {l.qty === 1 ? <Trash2 className="size-4" /> : <Minus className="size-4" />}
                  </button>
                  <span className="w-6 text-center font-semibold" aria-label={`Quantity of ${l.name}`}>
                    {l.qty}
                  </span>
                  <button type="button" className={qtyBtn} aria-label={`Add one ${l.name}`} onClick={() => setQty(l.id, l.qty + 1)}>
                    <Plus className="size-4" />
                  </button>
                  <span className="w-20 text-right font-bold text-primary">{formatPrice(l.price * l.qty)}</span>
                </div>
              </li>
            ))}
          </ul>
          <div className="h-fit rounded-[20px] bg-card p-5 shadow-soft">
            <h2 className="mb-3 text-[1.3rem]">Summary</h2>
            <div className="mb-2 flex justify-between text-[0.95rem]">
              <span>Subtotal</span>
              <span>{formatPrice(cartSubtotal(cart))}</span>
            </div>
            <p className="text-sm text-muted-foreground">Delivery fee is added at checkout, based on distance.</p>
            <PillButton asChild className="mt-4 w-full">
              <Link to="/checkout">Go to checkout</Link>
            </PillButton>
          </div>
        </div>
      )}
    </div>
  );
}
