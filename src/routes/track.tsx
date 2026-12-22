import { createFileRoute, Link } from "@tanstack/react-router";
import { CircleUserRound } from "lucide-react";

import { DemoNotice } from "@/components/demo-notice";
import { PillButton } from "@/components/pill-button";
import { TrackingIllustration } from "@/components/tracking-illustration";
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

  const current = order ? ORDER_STATUSES.indexOf(order.status) : -1;

  return (
    <div>
      <h1 className="text-[1.8rem]">{order ? `Track order #${order.number}` : "Track order"}</h1>
      <p className="mt-2 text-sm text-body">From our coffee bar to your office.</p>
      <div className="cafe-enter mx-auto my-6 max-w-[600px] rounded-[28px] bg-card p-4 shadow-soft sm:p-6">
        <TrackingIllustration />
        <div className="mt-5">
          <DemoNotice>
            {order ? "Demo: the illustration is not your rider's location. Status updates are saved only on this device." : "Preview only — this is a sample tracking design, not an active delivery."}
          </DemoNotice>
        </div>
        <ol className="my-6 flex flex-col gap-4">
          {ORDER_STATUSES.map((status, i) => (
            <li key={status} className="flex items-center gap-4" aria-current={i === current ? "step" : undefined}>
              <span
                className={cn(
                  "size-5 shrink-0 rounded-full transition-colors duration-300",
                  i <= current ? "bg-success" : "bg-border",
                  i === current && "ring-4 ring-success/25",
                )}
              />
              <span className={cn("font-medium", i > current && "text-muted-foreground")}>{STATUS_LABELS[status]}</span>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex items-center gap-4 rounded-[20px] bg-primary p-4 text-primary-foreground">
          <CircleUserRound className="size-10 shrink-0" aria-hidden />
          <div className="min-w-0 text-sm">
            <strong className="block">Delivery partner · preview</strong>
            Rider details will appear here once live deliveries are connected.
          </div>
        </div>
        <div className="mt-4">
          {!order && <>
            <p className="mb-4 text-sm text-body">You haven't placed an order on this device yet.</p>
            <PillButton asChild><Link to="/menu">Order now</Link></PillButton>
          </>}
        </div>
      </div>
    </div>
  );
}
