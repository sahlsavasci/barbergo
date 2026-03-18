import { InputHTMLAttributes, forwardRef } from "react";

import { cn } from "@/lib/utils";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  message?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, label, message, ...props },
  ref,
) {
  return (
    <label className="flex w-full flex-col gap-2 text-sm font-medium text-foreground">
      {label ? <span>{label}</span> : null}
      <input
        ref={ref}
        className={cn(
          "h-12 rounded-2xl border border-border bg-surface-strong px-4 text-sm outline-none",
          "placeholder:text-muted focus:border-accent focus:ring-4 focus:ring-[rgba(199,120,36,0.12)]",
          className,
        )}
        {...props}
      />
      {message ? <span className="text-xs text-muted">{message}</span> : null}
    </label>
  );
});
