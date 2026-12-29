import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

const variants = {
  primary:
    "bg-ink text-white hover:bg-neutral-800 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2",
  secondary: "border border-neutral-300 bg-white text-ink hover:bg-neutral-50",
  ghost: "text-neutral-600 hover:bg-neutral-100",
} as const;

const base =
  "inline-flex h-9 items-center justify-center rounded-lg px-3.5 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-40";

export type ButtonVariant = keyof typeof variants;

export function buttonClass(variant: ButtonVariant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

export function Button({
  className,
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  return <button type={type} className={buttonClass(variant, className)} {...props} />;
}

export const fieldClass =
  "h-11 w-full rounded-lg border border-neutral-300 bg-white px-3 text-sm text-ink placeholder:text-neutral-400 focus:border-ink focus:outline-none focus:ring-1 focus:ring-ink disabled:bg-neutral-100";

export const labelClass = "mb-1.5 block text-sm font-medium text-neutral-700";

export const alertClass = "rounded-lg bg-ink px-3 py-2 text-sm text-white";

export const noticeClass =
  "rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-800";
