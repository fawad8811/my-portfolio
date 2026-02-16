import * as React from "react";
import { cn } from "@/lib/cn";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          "flex min-h-[120px] w-full cursor-pointer resize-y rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 shadow-[0_1px_2px_rgba(15,23,42,0.04)] outline-none transition focus:border-zinc-900 focus:ring-0 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50",
          className
        )}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

