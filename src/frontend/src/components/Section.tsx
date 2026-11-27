import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  eyebrow: string;
  title?: string;
  children: ReactNode;
  className?: string;
}

export function Section({
  id,
  eyebrow,
  title,
  children,
  className,
}: SectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-20 py-24 md:py-32", className)}>
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
        <p className="label-micro text-muted-foreground">{eyebrow}</p>
        {title ? (
          <h2 className="mt-6 max-w-3xl font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            {title}
          </h2>
        ) : null}
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
