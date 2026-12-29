import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

const variants = {
  solid: "bg-ink text-white",
  muted: "bg-neutral-100 text-neutral-700",
  outline: "border border-neutral-300 text-neutral-700",
} as const;

export type BadgeVariant = keyof typeof variants;

export function Badge({
  className,
  variant = "muted",
  ...props
}: HTMLAttributes<HTMLSpanElement> & { variant?: BadgeVariant }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
