import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-fuchsia-400/35 bg-fuchsia-500/15 text-fuchsia-700 dark:text-fuchsia-200",
        emerald:
          "border-emerald-400/35 bg-emerald-500/15 text-emerald-700 dark:text-emerald-200",
        amber:
          "border-amber-400/35 bg-amber-500/15 text-amber-700 dark:text-amber-200",
        sky:
          "border-violet-400/35 bg-violet-500/15 text-violet-700 dark:text-violet-200",
        indigo:
          "border-purple-400/35 bg-purple-500/15 text-purple-700 dark:text-purple-200",
        rose:
          "border-rose-400/35 bg-rose-500/15 text-rose-700 dark:text-rose-200",
        muted:
          "border-white/15 bg-white/[0.06] text-slate-700 dark:text-slate-300",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
