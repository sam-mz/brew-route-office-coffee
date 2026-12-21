import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";

import { DemoNotice } from "@/components/demo-notice";
import { PillButton } from "@/components/pill-button";
import { formatPrice } from "@/lib/pricing";
import { seo } from "@/lib/seo";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/confirmation")({
  validateSearch: (search: Record<string, unknown>): { order?: string } => {
    const order = search["order"];
    return typeof order === "string" && order ? { order } : {};
  },
  head: () => ({
    meta: [...seo("Order confirmed · Brew & Co", "Your Brew & Co office order summary."), { name: "robots", content: "noindex" }],
  }),
  component: ConfirmationPage,
});

function ConfirmationPage() {
  const { order: number } = Route.useSearch();
  const { orders } = useStore();
  const order = orders.find((o) => o.number === number) ?? orders[0];

  if (!order) {
    return (
      <div className="mx-auto my-8 max-w-[600px] rounded-[20px] bg-card p-8 text-center shadow-soft">
        <h1 className="mb-2 text-[1.8rem]">No order yet</h1>
        <p className="mb-4 text-body">Once you place an order, its confirmation shows up here.</p>
        <PillButton asChild>
          <Link to="/menu">Browse the menu</Link>
        </PillButton>
      </div>
    );
  }

  return (
    <div className="mx-auto my-8 max-w-[600px] rounded-[20px] bg-card p-6 text-center shadow-soft">
      <CheckCircle2 className="mx-auto size-16 text-success" aria-hidden />
      <h1 className="mt-2 text-[1.8rem]">Order confirmed!</h1>
      <p className="text-body">Order #{order.number}</p>
      <p className="text-body">{order.when}</p>
      <p className="font-semibold text-body">Total: {formatPrice(order.total)}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-4">
        <PillButton asChild>
          <Link to="/track" search={{ order: order.number }}>
            Track order
          </Link>
        </PillButton>
        <PillButton asChild variant="secondary">
          <Link to="/menu">Continue shopping</Link>
        </PillButton>
      </div>
      <div className="mt-6 text-left">
        <DemoNotice>Demo: this order is saved on this device only and hasn't been sent to a café.</DemoNotice>
      </div>
    </div>
  );
}
