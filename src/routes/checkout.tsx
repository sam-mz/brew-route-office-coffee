import { useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { LocateFixed } from "lucide-react";
import { toast } from "sonner";

import { DemoNotice } from "@/components/demo-notice";
import { PillButton } from "@/components/pill-button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { deliveryFeeFor, formatPrice, MAX_DELIVERY_KM } from "@/lib/pricing";
import { seo } from "@/lib/seo";
import { cartLines, cartSubtotal, placeOrder, useStore } from "@/lib/store";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: seo("Checkout · Brew & Co", "Enter your office address and delivery time to place your order."),
  }),
  component: CheckoutPage,
});

const inputClass =
  "w-full rounded-2xl border border-border bg-card px-4 py-3 text-[0.9rem] focus:border-transparent focus:outline-2 focus:outline-orange";
const labelClass = "mb-1 block text-[0.8rem] font-medium text-body";

function CheckoutPage() {
  const { cart } = useStore();
  const navigate = useNavigate();
  const lines = cartLines(cart);
  const subtotal = cartSubtotal(cart);

  const [form, setForm] = useState({
    company: "",
    name: "",
    phone: "",
    address: "",
    floor: "",
    instructions: "",
    distance: "",
  });
  const [timing, setTiming] = useState("asap");
  const [time, setTime] = useState("");

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const distanceKm = form.distance === "" ? NaN : Number(form.distance);
  const fee = deliveryFeeFor(distanceKm);
  const outOfRange = Number.isFinite(distanceKm) && distanceKm > MAX_DELIVERY_KM;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (fee === null) {
      toast.error(outOfRange ? "That's outside our 10 km delivery area." : "Enter the distance to your office.");
      return;
    }
    if (timing === "later" && !time) {
      toast.error("Choose a delivery time.");
      return;
    }
    const order = placeOrder({
      company: form.company.trim(),
      name: form.name.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      floor: form.floor.trim(),
      instructions: form.instructions.trim(),
      distanceKm,
      when: timing === "asap" ? "As soon as possible (25–35 min)" : `Scheduled for ${time}`,
    });
    if (!order) {
      toast.error("Your cart is empty.");
      return;
    }
    void navigate({ to: "/confirmation", search: { order: order.number } });
  };

  if (lines.length === 0) {
    return (
      <div>
        <h1 className="mb-4 text-[1.8rem]">Checkout</h1>
        <div className="rounded-[20px] bg-card p-8 text-center shadow-soft">
          <p className="mb-4 text-body">Your cart is empty, so there's nothing to check out yet.</p>
          <PillButton asChild>
            <Link to="/menu">Browse the menu</Link>
          </PillButton>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit}>
      <h1 className="mb-4 text-[1.8rem]">Checkout</h1>
      <div className="grid gap-6 md:grid-cols-[1fr_0.8fr]">
        <div>
          <div className="rounded-[20px] bg-card p-5 shadow-soft">
            <h2 className="mb-3 text-[1.3rem]">Office location &amp; contact</h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="company" className={labelClass}>Company / Office name</label>
                <input id="company" className={inputClass} placeholder="Tech Park Inc." maxLength={100} value={form.company} onChange={set("company")} />
              </div>
              <div>
                <label htmlFor="name" className={labelClass}>Your name</label>
                <input id="name" required className={inputClass} placeholder="John Doe" maxLength={100} value={form.name} onChange={set("name")} />
              </div>
              <div>
                <label htmlFor="phone" className={labelClass}>Mobile number</label>
                <input id="phone" type="tel" required className={inputClass} placeholder="+91 98765 43210" maxLength={20} value={form.phone} onChange={set("phone")} />
              </div>
              <div>
                <label htmlFor="address" className={labelClass}>Office address</label>
                <input id="address" required className={inputClass} placeholder="123 Business Ave" maxLength={200} value={form.address} onChange={set("address")} />
              </div>
              <div>
                <label htmlFor="floor" className={labelClass}>Floor / Room / Desk</label>
                <input id="floor" className={inputClass} placeholder="3rd Floor, Room 301" maxLength={100} value={form.floor} onChange={set("floor")} />
              </div>
              <div>
                <label htmlFor="distance" className={labelClass}>Distance from our café (km)</label>
                <input id="distance" type="number" inputMode="decimal" min={0} step={0.1} required className={inputClass} placeholder="2.5" value={form.distance} onChange={set("distance")} />
                {outOfRange && (
                  <p className="mt-1 text-sm text-destructive">
                    We deliver within 10 km. For offices further away, please contact us.
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="instructions" className={labelClass}>Delivery instructions</label>
                <textarea id="instructions" rows={2} className={inputClass} placeholder="Call on arrival" maxLength={300} value={form.instructions} onChange={set("instructions")} />
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <PillButton type="button" variant="secondary" size="small" disabled>
                <LocateFixed aria-hidden /> Use current location
              </PillButton>
              <span className="text-xs text-muted-foreground">Not connected yet – enter the distance above.</span>
            </div>
          </div>

          <div className="mt-4 rounded-[20px] bg-card p-5 shadow-soft">
            <h2 className="mb-3 text-[1.3rem]">Delivery time</h2>
            <label id="when-label" className={labelClass}>When?</label>
            <Select value={timing} onValueChange={setTiming}>
              <SelectTrigger aria-labelledby="when-label" className="h-auto rounded-2xl border-border bg-card px-4 py-3 text-[0.9rem] shadow-none">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="asap">As soon as possible (25–35 min)</SelectItem>
                <SelectItem value="later">Schedule for later</SelectItem>
              </SelectContent>
            </Select>
            {timing === "later" && (
              <div className="mt-4">
                <label htmlFor="time" className={labelClass}>Delivery time today</label>
                <input id="time" type="time" className={inputClass} value={time} onChange={(e) => setTime(e.target.value)} />
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="rounded-[20px] bg-card p-5 shadow-soft">
            <h2 className="mb-3 text-[1.3rem]">Order summary</h2>
            {lines.map((l) => (
              <div key={l.id} className="mb-2 flex justify-between gap-3 text-[0.95rem]">
                <span>
                  {l.qty} × {l.name}
                </span>
                <span>{formatPrice(l.price * l.qty)}</span>
              </div>
            ))}
            <div className="mt-3 mb-2 flex justify-between border-t border-border pt-3 text-[0.95rem]">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="mb-2 flex justify-between text-[0.95rem]">
              <span>Delivery fee</span>
              <span>{fee !== null ? formatPrice(fee) : outOfRange ? "Contact us" : "Enter distance"}</span>
            </div>
            <div className="mt-3 flex justify-between border-t border-border pt-3 text-[1.2rem] font-bold text-primary">
              <span>Total</span>
              <span>{formatPrice(subtotal + (fee ?? 0))}</span>
            </div>
            <PillButton type="submit" className="mt-4 w-full" disabled={outOfRange}>
              Confirm order
            </PillButton>
            <div className="mt-4">
              <DemoNotice>
                Demo: ordering isn't connected yet. Your order is saved on this device only – no café receives it
                and no payment is taken.
              </DemoNotice>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
