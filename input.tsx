import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "h-11 w-full rounded-md border border-white/12 bg-black/25 px-3 text-sm text-white outline-none transition placeholder:text-zinc-500 focus:border-orange/70 focus:ring-2 focus:ring-orange/20",
        className
      )}
      {...props}
    />
  )
);

Input.displayName = "Input";
