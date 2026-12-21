import { Info } from "lucide-react";
import type { ReactNode } from "react";

export function DemoNotice({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-2 rounded-xl bg-warn-bg px-4 py-3 text-sm text-warn-fg">
      <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
      <p>{children}</p>
    </div>
  );
}
