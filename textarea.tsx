import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "min-h-28 w-full rounded-md border border-white/12 bg-black/25 px-3 py-2 text-sm text-white outline-none transition placeholder:text-zinc-500 focus:border-orange/70 focus:ring-2 focus:ring-orange/20",
        className
      )}
      {...props}
    />
  )
);

Textarea.displayName = "Textarea";
