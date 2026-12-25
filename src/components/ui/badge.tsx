import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-emerald-500/30 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300",
        emerald:
          "border-emerald-500/30 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300",
        amber:
          "border-amber-500/30 bg-amber-500/12 text-amber-700 dark:text-amber-300",
        sky:
          "border-sky-500/30 bg-sky-500/12 text-sky-700 dark:text-sky-300",
        indigo:
          "border-indigo-500/30 bg-indigo-500/12 text-indigo-700 dark:text-indigo-300",
        rose:
          "border-rose-500/30 bg-rose-500/12 text-rose-700 dark:text-rose-300",
        muted:
          "border-slate-200 bg-slate-100 text-slate-700 dark:border-[#1F2937] dark:bg-slate-800/80 dark:text-slate-300",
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
