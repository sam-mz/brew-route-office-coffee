import { createFileRoute } from "@tanstack/react-router";

import { DemoNotice } from "@/components/demo-notice";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatPrice } from "@/lib/pricing";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { ORDER_STATUSES, setOrderStatus, STATUS_LABELS, useStore, type OrderStatus } from "@/lib/store";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [...seo("Admin dashboard · Brew & Co", "Manage Brew & Co office orders."), { name: "robots", content: "noindex" }],
  }),
  component: AdminPage,
});

const STATUS_STYLE: Record<OrderStatus, string> = {
  received: "bg-sand text-primary",
  preparing: "bg-warn-bg text-warn-fg",
  out: "bg-info-bg text-info-fg",
  delivered: "bg-ok-bg text-ok-fg",
};

function isStatus(value: string): value is OrderStatus {
  return (ORDER_STATUSES as readonly string[]).includes(value);
}

function AdminPage() {
  const { orders } = useStore();
  const active = orders.filter((o) => o.status !== "delivered").length;
  const revenue = orders.reduce((sum, o) => sum + o.total, 0);

  const stats = [
    { label: "Orders", value: String(orders.length) },
    { label: "In progress", value: String(active) },
    { label: "Order value", value: formatPrice(revenue) },
  ];

  return (
    <div>
      <h1 className="mb-4 text-[1.8rem]">Admin dashboard</h1>
      <div className="mb-6">
        <DemoNotice>
          Demo: this dashboard shows only orders placed on this device, and anyone can open it until sign-in is
          connected.
        </DemoNotice>
      </div>
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <section>
          <h2 className="mb-3 text-[1.3rem]">Orders</h2>
          {orders.length === 0 ? (
            <div className="rounded-2xl bg-card p-6 text-center text-body shadow-soft">No orders yet.</div>
          ) : (
            <ul className="flex flex-col gap-3">
              {orders.map((o) => (
                <li key={o.number} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-card p-4 shadow-soft">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <strong>#{o.number}</strong>
                      <span className={cn("rounded-full px-3 py-0.5 text-[0.7rem] font-semibold", STATUS_STYLE[o.status])}>
                        {STATUS_LABELS[o.status]}
                      </span>
                    </div>
                    <div className="text-sm text-body">
                      {o.name}
                      {o.company ? ` · ${o.company}` : ""} · {o.address}
                      {o.floor ? `, ${o.floor}` : ""}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {o.lines.map((l) => `${l.qty} × ${l.name}`).join(", ")} · {formatPrice(o.total)} · {o.when}
                    </div>
                  </div>
                  <Select value={o.status} onValueChange={(v) => isStatus(v) && setOrderStatus(o.number, v)}>
                    <SelectTrigger aria-label={`Status of order ${o.number}`} className="h-auto w-[180px] rounded-full border-border bg-card px-4 py-2 text-sm shadow-none">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {ORDER_STATUSES.map((s) => (
                        <SelectItem key={s} value={s}>
                          {STATUS_LABELS[s]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </li>
              ))}
            </ul>
          )}
        </section>
        <aside>
          <h2 className="mb-3 text-[1.3rem]">Overview</h2>
          <div className="flex flex-col gap-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-card p-4 shadow-soft">
                <div className="text-sm text-muted-foreground">{s.label}</div>
                <div className="text-2xl font-bold text-primary">{s.value}</div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
