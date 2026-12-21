import { createFileRoute, Link } from "@tanstack/react-router";

import { DemoNotice } from "@/components/demo-notice";
import { PillButton } from "@/components/pill-button";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/signin")({
  head: () => ({
    meta: seo("Sign in · Brew & Co", "Sign in to Brew & Co, or order as a guest with no account needed."),
  }),
  component: SignInPage,
});

const inputClass = "w-full rounded-2xl border border-border bg-card px-4 py-3 text-[0.9rem] disabled:opacity-60";
const labelClass = "mb-1 block text-[0.8rem] font-medium text-body";

function SignInPage() {
  return (
    <div className="mx-auto my-8 max-w-[400px] rounded-[20px] bg-card p-5 shadow-soft">
      <h1 className="text-[1.8rem]">Sign in</h1>
      <p className="mb-4 text-body">Guest checkout is available – no account needed.</p>
      <div className="mb-4">
        <DemoNotice>Demo: sign-in isn't connected yet, so accounts can't be created or used.</DemoNotice>
      </div>
      <div className="mb-4">
        <label htmlFor="email" className={labelClass}>Email</label>
        <input id="email" type="email" disabled className={inputClass} placeholder="you@company.com" />
      </div>
      <div className="mb-4">
        <label htmlFor="password" className={labelClass}>Password</label>
        <input id="password" type="password" disabled className={inputClass} placeholder="••••••••" />
      </div>
      <PillButton type="button" disabled className="w-full">
        Sign in
      </PillButton>
      <p className="mt-4 text-[0.8rem] text-body">
        No account needed:{" "}
        <Link to="/menu" className="font-medium text-orange hover:underline">
          continue as guest
        </Link>
      </p>
    </div>
  );
}
