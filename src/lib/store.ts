// The one place that reads and writes saved data (cart and orders).
// It currently keeps everything in this browser; move it to a real backend here.
import { useSyncExternalStore } from "react";

import { findItem } from "./catalog";
import { deliveryFeeFor } from "./pricing";

export const ORDER_STATUSES = ["received", "preparing", "out", "delivered"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const STATUS_LABELS: Record<OrderStatus, string> = {
  received: "Order received",
  preparing: "Preparing",
  out: "Out for delivery",
  delivered: "Delivered",
};

export type CartLine = { id: string; qty: number };
export type OrderLine = { id: string; name: string; price: number; qty: number };

export type OrderDetails = {
  company: string;
  name: string;
  phone: string;
  address: string;
  floor: string;
  instructions: string;
  distanceKm: number;
  when: string;
};

export type Order = OrderDetails & {
  number: string;
  lines: OrderLine[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
};

type State = { cart: CartLine[]; orders: Order[] };

const KEY = "brewco:v1";
const EMPTY: State = { cart: [], orders: [] };
const FIRST_ORDER_NUMBER = 1042;

let state: State = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<State>;
      state = {
        cart: Array.isArray(parsed.cart) ? parsed.cart : [],
        orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      };
    }
  } catch {
    state = EMPTY;
  }
}

function setState(next: State) {
  state = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage can be full or blocked; the app still works for this visit.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): State {
  load();
  return state;
}

function getServerSnapshot(): State {
  return EMPTY;
}

export function useStore(): State {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function cartLines(cart: CartLine[]): OrderLine[] {
  return cart.flatMap((line) => {
    const item = findItem(line.id);
    return item ? [{ id: item.id, name: item.name, price: item.price, qty: line.qty }] : [];
  });
}

export function cartSubtotal(cart: CartLine[]): number {
  return cartLines(cart).reduce((sum, l) => sum + l.price * l.qty, 0);
}

export function cartCount(cart: CartLine[]): number {
  return cart.reduce((sum, l) => sum + l.qty, 0);
}

export function addToCart(id: string) {
  const s = getSnapshot();
  const existing = s.cart.find((l) => l.id === id);
  const cart = existing
    ? s.cart.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l))
    : [...s.cart, { id, qty: 1 }];
  setState({ ...s, cart });
}

export function setQty(id: string, qty: number) {
  const s = getSnapshot();
  const cart =
    qty <= 0 ? s.cart.filter((l) => l.id !== id) : s.cart.map((l) => (l.id === id ? { ...l, qty } : l));
  setState({ ...s, cart });
}

/** Saves the cart as an order. Returns null when the cart is empty or the office is out of range. */
export function placeOrder(details: OrderDetails): Order | null {
  const s = getSnapshot();
  const lines = cartLines(s.cart);
  const deliveryFee = deliveryFeeFor(details.distanceKm);
  if (lines.length === 0 || deliveryFee === null) return null;
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const order: Order = {
    ...details,
    number: `BC-${FIRST_ORDER_NUMBER + s.orders.length}`,
    lines,
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
    status: "received",
    createdAt: new Date().toISOString(),
  };
  setState({ cart: [], orders: [order, ...s.orders] });
  return order;
}

export function setOrderStatus(number: string, status: OrderStatus) {
  const s = getSnapshot();
  setState({ ...s, orders: s.orders.map((o) => (o.number === number ? { ...o, status } : o)) });
}
