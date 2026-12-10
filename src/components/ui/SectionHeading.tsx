import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

/**
 * Consistent editorial header for homepage content sections.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl space-y-2.5", className)}>
      <p className="font-mono text-xs font-medium tracking-wider text-zinc-500 uppercase">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
