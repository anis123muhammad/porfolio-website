import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  bordered?: boolean;
}

/**
 * Semantic section wrapper providing consistent vertical rhythm and anchor offset.
 */
export function Section({
  id,
  children,
  className,
  bordered = true,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-20 py-16 sm:py-20",
        bordered && "border-b border-zinc-200/80",
        className,
      )}
    >
      {children}
    </section>
  );
}
