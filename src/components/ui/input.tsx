import * as React from "react";
import { cn } from "@/lib/cn";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "flex h-10 w-full rounded-xl border border-zinc-200 bg-white px-3 text-sm text-zinc-900 shadow-[0_1px_2px_rgba(15,23,42,0.04)] outline-none transition focus:border-zinc-900 focus:ring-0 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

