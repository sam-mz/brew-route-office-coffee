import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const pillButtonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-brand hover:-translate-y-px hover:bg-primary-hover",
        secondary:
          "border border-primary/10 bg-card text-primary shadow-soft hover:border-primary hover:bg-cream-hover",
        orange:
          "bg-orange text-orange-foreground shadow-orange hover:-translate-y-px hover:bg-orange-hover",
      },
      size: {
        default: "px-7 py-3.5 text-[0.95rem]",
        small: "px-4 py-2 text-[0.85rem]",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

export interface PillButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof pillButtonVariants> {
  asChild?: boolean;
}

export const PillButton = React.forwardRef<HTMLButtonElement, PillButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp ref={ref} className={cn(pillButtonVariants({ variant, size }), className)} {...props} />;
  },
);
PillButton.displayName = "PillButton";
