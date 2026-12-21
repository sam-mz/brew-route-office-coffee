import { createFileRoute, Link } from "@tanstack/react-router";
import { CircleUserRound } from "lucide-react";

import { DemoNotice } from "@/components/demo-notice";
import { PillButton } from "@/components/pill-button";
import { cn } from "@/lib/utils";
import { seo } from "@/lib/seo";
import { ORDER_STATUSES, STATUS_LABELS, useStore } from "@/lib/store";

export const Route = createFileRoute("/track")({
  validateSearch: (search: Record<string, unknown>): { order?: string } => {
    const order = search["order"];
    return typeof order === "string" && order ? { order } : {};
  },
  head: () => ({
    meta: seo("Track your order · Brew & Co", "Follow your office coffee order from brewing to your floor."),
  }),
  component: TrackPage,
});

function TrackPage() {
  const { order: number } = Route.useSearch();
  const { orders } = useStore();
  const order = orders.find((o) => o.number === number) ?? orders[0];

  if (!order) {
    return (
      <div>
        <h1 className="text-[1.8rem]">Track order</h1>
        <div className="mx-auto my-6 max-w-[500px] rounded-[20px] bg-card p-8 text-center shadow-soft">
          <p className="mb-4 text-body">You haven't placed an order on this device yet.</p>
          <PillButton asChild>
            <Link to="/menu">Order now</Link>
          </PillButton>
        </div>
      </div>
    );
  }

  const current = ORDER_STATUSES.indexOf(order.status);

  return (
    <div>
      <h1 className="text-[1.8rem]">Track order #{order.number}</h1>
      <div className="mx-auto my-6 max-w-[500px] rounded-[20px] bg-card p-5 shadow-soft">
        <ol className="my-6 flex flex-col gap-4">
          {ORDER_STATUSES.map((status, i) => (
            <li key={status} className="flex items-center gap-4" aria-current={i === current ? "step" : undefined}>
              <span
                className={cn(
                  "size-5 rounded-full",
                  i <= current ? "bg-success" : "bg-border",
                  i === current && "ring-4 ring-success/25",
                )}
              />
              <span className={cn("font-medium", i > current && "text-muted-foreground")}>{STATUS_LABELS[status]}</span>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex items-center gap-4 rounded-[20px] bg-muted p-4">
          <CircleUserRound className="size-10 shrink-0 text-primary" aria-hidden />
          <div className="min-w-0 text-sm text-body">
            <strong className="block text-foreground">Delivery partner</strong>
            Your rider's name and call button will show here once deliveries are connected.
          </div>
        </div>
        <div className="mt-4">
          <DemoNotice>
            Demo: tracking isn't live yet. The status changes only when it is updated on the admin dashboard
            on this device.
          </DemoNotice>
        </div>
      </div>
    </div>
  );
}
