import { createFileRoute } from "@tanstack/react-router";

import { PackageCard } from "@/components/product-card";
import { PACKAGES } from "@/lib/catalog";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: seo(
      "Office Party Packages · Brew & Co",
      "Meeting boxes and party packages with coffee, snacks and desserts for teams of 6 to 30.",
    ),
  }),
  component: PackagesPage,
});

function PackagesPage() {
  return (
    <div>
      <h1 className="mb-4 text-[1.8rem]">Office party packages</h1>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
        {PACKAGES.map((p) => (
          <PackageCard key={p.id} pkg={p} detailed />
        ))}
      </div>
    </div>
  );
}
