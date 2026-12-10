import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "subtle" | "outline";
  className?: string;
}

const variantClasses: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default: "border-zinc-200 bg-zinc-100/80 text-zinc-700",
  subtle: "border-zinc-200/70 bg-white text-zinc-600",
  outline: "border-zinc-300 bg-transparent text-zinc-600",
};

/**
 * Compact label pill for tech stacks, categories, and placeholder markers.
 */
export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-medium transition-colors",
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
