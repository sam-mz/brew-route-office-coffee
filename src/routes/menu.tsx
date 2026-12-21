import { createFileRoute } from "@tanstack/react-router";

import { ProductCard } from "@/components/product-card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CATEGORIES, PRODUCTS } from "@/lib/catalog";
import { seo } from "@/lib/seo";

type MenuSearch = { q?: string; category?: string; sort?: string };

export const Route = createFileRoute("/menu")({
  validateSearch: (search: Record<string, unknown>): MenuSearch => {
    const out: MenuSearch = {};
    const q = search["q"];
    const category = search["category"];
    const sort = search["sort"];
    if (typeof q === "string" && q) out.q = q;
    if (typeof category === "string" && category) out.category = category;
    if (typeof sort === "string" && sort) out.sort = sort;
    return out;
  },
  head: () => ({
    meta: seo(
      "Menu · Brew & Co",
      "Hot and cold coffee, tea, sandwiches, pastries, snacks and desserts for office delivery.",
    ),
  }),
  component: MenuPage,
});

const fieldClass = "h-auto rounded-full border-border bg-card px-4 py-3 text-sm shadow-none";

function MenuPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  const setParam = (key: keyof MenuSearch, value: string) => {
    void navigate({
      to: ".",
      replace: true,
      search: (prev) => {
        const next = { ...prev };
        if (value) next[key] = value;
        else delete next[key];
        return next;
      },
    });
  };

  const q = (search.q ?? "").trim().toLowerCase();
  const category = CATEGORIES.find((c) => c === search.category);
  const sort = search.sort === "price" ? "price" : "popular";

  const items = PRODUCTS.filter((p) => !category || p.category === category)
    .filter((p) => !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q))
    .sort((a, b) => (sort === "price" ? a.price - b.price : b.rating - a.rating));

  return (
    <div>
      <h1 className="mb-4 text-[1.8rem]">Menu</h1>
      <div className="mb-6 flex flex-wrap gap-4">
        <input
          type="search"
          aria-label="Search menu"
          placeholder="Search menu..."
          value={search.q ?? ""}
          onChange={(e) => setParam("q", e.target.value)}
          className="min-w-[200px] flex-1 rounded-full border border-border bg-card px-4 py-3 text-sm focus:border-transparent focus:outline-2 focus:outline-orange"
        />
        <Select value={category ?? "all"} onValueChange={(v) => setParam("category", v === "all" ? "" : v)}>
          <SelectTrigger aria-label="Category" className={`${fieldClass} w-[190px]`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {CATEGORIES.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={sort} onValueChange={(v) => setParam("sort", v === "popular" ? "" : v)}>
          <SelectTrigger aria-label="Sort" className={`${fieldClass} w-[200px]`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="popular">Sort by: Popular</SelectItem>
            <SelectItem value="price">Price: low to high</SelectItem>
          </SelectContent>
        </Select>
      </div>
      {items.length === 0 ? (
        <p className="py-8 text-center text-body">Nothing on the menu matches that search.</p>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4 md:grid-cols-[repeat(auto-fill,minmax(220px,1fr))]">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
