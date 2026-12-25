import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/70 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] min-h-[44px] cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "ef-gradient-bg text-slate-950 font-bold hover:brightness-105 shadow-[0_6px_24px_var(--ef-glow-1)]",
        secondary:
          "bg-slate-200/80 text-zinc-900 hover:bg-slate-200 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:bg-slate-800 border border-slate-300/70 dark:border-slate-700/80",
        outline:
          "border border-slate-300 dark:border-[#1F2937] bg-transparent text-zinc-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/60",
        ghost:
          "bg-transparent text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-zinc-950 dark:hover:text-white",
      },
      size: {
        default: "px-5 py-2.5",
        sm: "min-h-[38px] px-3.5 py-2 text-xs rounded-lg",
        lg: "min-h-[50px] px-6 py-3 text-base",
        icon: "h-11 w-11 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
