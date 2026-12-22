import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Coffee, Home, MapPin, Menu, ShoppingBag, Truck, User, UtensilsCrossed, X } from "lucide-react";

import { PillButton } from "@/components/pill-button";
import { cartCount, useStore } from "@/lib/store";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/packages", label: "Office Packages" },
  { to: "/track", label: "Track Order" },
  { to: "/signin", label: "Sign In" },
] as const;

const BOTTOM_NAV = [
  { to: "/", label: "Home", icon: Home },
  { to: "/menu", label: "Menu", icon: UtensilsCrossed },
  { to: "/cart", label: "Cart", icon: ShoppingBag },
  { to: "/track", label: "Track", icon: Truck },
  { to: "/signin", label: "Account", icon: User },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const count = cartCount(useStore().cart);

  return (
    <div className="mx-auto flex min-h-screen max-w-[1440px] flex-col bg-background">
      <header className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-3 border-b border-primary/10 px-6 py-[1.2rem]">
        <Link to="/" className="flex items-center gap-1.5 text-2xl font-bold tracking-tight text-primary">
          <Coffee className="size-7 text-orange" aria-hidden />
          Brew &amp; Co
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "text-orange" }}
              className="brew-nav text-[0.95rem] font-medium hover:text-orange"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1.5 rounded-full bg-card px-4 py-2 text-[0.85rem] whitespace-nowrap shadow-soft sm:inline-flex">
            <MapPin className="size-4 text-orange" aria-hidden />
            Office: 3rd Floor, Tech Park
          </div>
          <Link
            to="/cart"
            aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
            activeProps={{ className: "text-orange" }}
            className="brew-control relative hidden size-10 items-center justify-center rounded-full bg-card text-primary shadow-soft md:flex"
          >
            <ShoppingBag className="size-5" aria-hidden />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 flex min-w-5 items-center justify-center rounded-full bg-orange px-1 text-[0.7rem] font-bold text-orange-foreground">
                {count}
              </span>
            )}
          </Link>
          <PillButton asChild size="small" className="hidden md:inline-flex">
            <Link to="/menu">Order Now</Link>
          </PillButton>
          <button
            type="button"
            className="brew-control flex size-11 cursor-pointer items-center justify-center rounded-full text-primary md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </header>

      {open && (
        <nav className="brew-menu flex flex-col gap-3 border-b border-foreground/5 bg-card px-6 pt-4 pb-6 md:hidden" aria-label="Mobile">
          {NAV.map((item) => (
            <Link key={item.to} to={item.to} activeOptions={{ exact: item.to === "/" }} activeProps={{ className: "text-orange" }} onClick={() => setOpen(false)} className="brew-nav w-fit py-1.5 font-medium">
              {item.label}
            </Link>
          ))}
          <Link to="/cart" activeProps={{ className: "text-orange" }} onClick={() => setOpen(false)} className="brew-nav w-fit py-1.5 font-bold">
            Cart{count > 0 ? ` (${count})` : ""}
          </Link>
        </nav>
      )}

      <main className="mx-auto w-full max-w-[1280px] flex-1 px-6 pt-8 pb-16">{children}</main>

      <footer className="mb-[4.5rem] rounded-t-[32px] bg-primary py-10 text-sand md:mb-0">
        <div className="mx-auto grid w-full max-w-[1280px] gap-8 px-6 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="mb-3 flex items-center gap-1.5 text-xl font-bold text-primary-foreground">
              <Coffee className="size-6 text-orange" aria-hidden />
              Brew &amp; Co
            </div>
            <p className="max-w-xs text-sm text-sand">
              Fresh coffee, team meeting boxes and office party packages, delivered to your desk.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-primary-foreground">Explore</h4>
            <div className="flex flex-col gap-2 text-sm">
              <Link to="/menu" className="hover:text-primary-foreground">Menu</Link>
              <Link to="/packages" className="hover:text-primary-foreground">Office Packages</Link>
              <Link to="/track" className="hover:text-primary-foreground">Track Order</Link>
              <Link to="/admin" className="hover:text-primary-foreground">Admin dashboard</Link>
            </div>
          </div>
          <div>
            <h4 className="mb-4 text-primary-foreground">Delivery</h4>
            <p className="text-sm text-sand">
              Offices within 10 km. Within 3 km ৳29 · 3–6 km ৳49 · 6–10 km ৳79.
            </p>
          </div>
        </div>
      </footer>

      <nav
        aria-label="Bottom"
        className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-foreground/5 bg-card px-4 py-3 shadow-soft md:hidden"
      >
        {BOTTOM_NAV.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "text-orange" }}
              inactiveProps={{ className: "text-muted-foreground" }}
              className="brew-bottom-nav relative flex min-w-14 flex-col items-center gap-0.5 rounded-2xl px-3 py-1 text-[0.7rem]"
            >
              <Icon className="size-5" aria-hidden />
              {item.label}
              {item.to === "/cart" && count > 0 && (
                <span className="absolute -top-1.5 right-0 flex min-w-4 items-center justify-center rounded-full bg-orange px-1 text-[0.6rem] font-bold text-orange-foreground">
                  {count}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
