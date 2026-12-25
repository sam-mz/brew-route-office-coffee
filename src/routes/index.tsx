import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Clock, MapPin, Smartphone, Star } from "lucide-react";

import beansPoster from "@/assets/video/coffee-beans-loop-poster.jpg.asset.json";
import beansLoop from "@/assets/video/coffee-beans-loop.mp4.asset.json";
import pourPoster from "@/assets/video/coffee-spread-pour-loop-poster.jpg.asset.json";
import pourLoop from "@/assets/video/coffee-spread-pour-loop.mp4.asset.json";
import { LoopVideo } from "@/components/loop-video";
import { PillButton } from "@/components/pill-button";
import { CafeReveal } from "@/components/cafe-reveal";
import { PackageCard, ProductCard } from "@/components/product-card";
import { CATEGORIES, PACKAGES, PRODUCTS } from "@/lib/catalog";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: seo(
      "Brew & Co · Office Coffee Delivery",
      "Fresh coffee, team meeting boxes and office party packages delivered right to your desk.",
    ),
  }),
  component: Index,
});

const STEPS = [
  { icon: Smartphone, title: "Choose your items", text: "Browse menu or pick a package" },
  { icon: MapPin, title: "Enter office address", text: "We'll calculate delivery fee" },
  { icon: Clock, title: "Schedule delivery", text: "ASAP or choose a time" },
  { icon: CheckCircle2, title: "Track your order", text: "From brewing to your floor" },
];

const REVIEWS = [
  { quote: "Our team loves the morning coffee boxes. Always on time and hot!", by: "Sarah, Team Lead" },
  { quote: "Ordered the celebration package for a birthday – perfect size and great snacks.", by: "Mark, Office Manager" },
  { quote: "Fast delivery to our floor, and the tracking is super helpful.", by: "Priya, Admin" },
];

const chipClass =
  "brew-control rounded-full bg-card px-5 py-2.5 text-[0.85rem] font-medium whitespace-nowrap text-primary shadow-soft hover:bg-primary hover:text-primary-foreground";

function SectionHeader({ title, link }: { title: string; link?: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <h2 className="text-2xl text-primary">{title}</h2>
      {link}
    </div>
  );
}

const moreLink = "text-[0.95rem] font-medium text-orange hover:underline";

function Index() {
  return (
    <div>
      <section className="mt-8 mb-12 flex flex-col gap-8 md:flex-row md:items-center">
        <div className="cafe-enter flex-1">
          <h1 className="mb-4 text-[2.2rem] leading-[1.2] text-primary md:text-5xl md:leading-[1.2]">
            Coffee and snacks delivered to your office
          </h1>
          <p className="mb-8 max-w-[500px] text-[1.05rem] text-body">
            Fresh coffee, team meeting boxes, and office party packages delivered right to your desk. No
            queue, no stress – just great coffee for your team.
          </p>
          <div className="flex flex-wrap gap-4">
            <PillButton asChild>
              <Link to="/menu">Order Now</Link>
            </PillButton>
            <PillButton asChild variant="secondary">
              <Link to="/packages">View Office Packages</Link>
            </PillButton>
          </div>
        </div>
        <LoopVideo
          src={pourLoop.url}
          poster={pourPoster.url}
          label="Hot coffee being poured into a clear mug beside takeaway cups and a box of croissants and sandwiches"
          className="h-[280px] w-full rounded-[32px] shadow-soft md:h-[320px] md:flex-[0.8] md:basis-0"
        />
      </section>

      <CafeReveal><section className="my-14">
        <SectionHeader title="Browse categories" link={<Link to="/menu" className={moreLink}>See all</Link>} />
        <div className="flex gap-3 overflow-x-auto pb-2">
          {CATEGORIES.map((c) => (
            <Link key={c} to="/menu" search={{ category: c }} className={chipClass}>
              {c}
            </Link>
          ))}
          <Link to="/packages" className={chipClass}>
            Office Packages
          </Link>
        </div>
      </section></CafeReveal>

      <CafeReveal><section className="my-14">
        <SectionHeader title="Popular right now" link={<Link to="/menu" className={moreLink}>View menu</Link>} />
        <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4 md:grid-cols-[repeat(auto-fill,minmax(220px,1fr))]">
          {PRODUCTS.filter((p) => p.popular)
            .slice(0, 8)
            .map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
        </div>
      </section></CafeReveal>

      <CafeReveal><section className="my-14">
        <div className="relative isolate overflow-hidden rounded-[32px] bg-primary shadow-soft">
          <LoopVideo
            src={beansLoop.url}
            poster={beansPoster.url}
            label="Roasted coffee beans falling in slow motion"
            className="h-[260px] w-full bg-primary md:h-[340px]"
          />
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-center bg-linear-to-r from-primary/85 via-primary/40 to-transparent p-7 md:p-12">
            <h2 className="max-w-[420px] text-[1.7rem] leading-tight text-primary-foreground md:text-[2.2rem]">
              Great coffee starts with the bean
            </h2>
            <p className="mt-2 max-w-[380px] text-sand">Brewed for your team and brought to your floor.</p>
            <div className="pointer-events-auto mt-5">
              <PillButton asChild variant="secondary" size="small">
                <Link to="/menu">Explore the menu</Link>
              </PillButton>
            </div>
          </div>
        </div>
      </section></CafeReveal>

      <CafeReveal><section className="my-14">
        <SectionHeader title="Office party packages" link={<Link to="/packages" className={moreLink}>See all</Link>} />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
          {PACKAGES.map((p) => (
            <PackageCard key={p.id} pkg={p} />
          ))}
        </div>
      </section></CafeReveal>

      <section className="my-14">
        <h2 className="text-[1.8rem]">How it works</h2>
        <div className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-6">
          {STEPS.map((s) => (
            <div key={s.title} className="text-center">
              <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <s.icon className="size-5" aria-hidden />
              </div>
              <h4>{s.title}</h4>
              <p className="text-[0.85rem] text-body">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="my-14">
        <h2 className="mb-6 text-[1.8rem]">What offices say</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
          {REVIEWS.map((r) => (
            <figure key={r.by} className="rounded-[20px] bg-card p-5 shadow-soft">
              <div className="flex gap-0.5 text-orange" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="size-4 fill-current" aria-hidden />
                ))}
              </div>
              <blockquote className="my-2 text-body">"{r.quote}"</blockquote>
              <figcaption className="font-semibold text-body">– {r.by}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="my-14">
        <div className="rounded-[20px] bg-primary p-5 shadow-soft">
          <h3 className="text-[1.3rem] text-primary-foreground">Delivery area</h3>
          <p className="text-sand">
            We currently deliver to offices within 10 km. Delivery fee: within 3 km ৳29, 3–6 km ৳49, 6–10 km
            ৳79. Over 10 km – contact us.
          </p>
        </div>
      </section>
    </div>
  );
}
