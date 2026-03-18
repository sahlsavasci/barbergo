import { ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  fullWidth?: boolean;
  variant?: "ghost" | "primary" | "secondary";
};

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  ghost:
    "border border-border bg-transparent text-foreground hover:border-accent hover:text-accent",
  primary:
    "bg-accent text-white shadow-[0_14px_30px_rgba(159,89,17,0.24)] hover:-translate-y-0.5 hover:bg-accent-strong",
  secondary:
    "border border-border bg-surface-strong text-foreground hover:border-accent hover:bg-[#fff5e8]",
};

export function Button({
  className,
  fullWidth,
  type = "button",
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex h-11 items-center justify-center rounded-2xl px-5 text-sm font-semibold",
        "disabled:cursor-not-allowed disabled:opacity-60",
        fullWidth && "w-full",
        variantClasses[variant],
        className,
      )}
      type={type}
      {...props}
    />
  );
}
