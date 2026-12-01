import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { Container } from "./container";

interface PageSectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  /** Renders the 1px hairline divider below the section (default: true). */
  bordered?: boolean;
}

/**
 * Full-bleed editorial section: background and divider span the viewport,
 * while the content is constrained by `Container`.
 */
export function PageSection({ id, children, className, bordered = true }: PageSectionProps) {
  return (
    <section
      id={id}
      className={cn("w-full", bordered && "border-b border-outline-variant", className)}
    >
      <Container>{children}</Container>
    </section>
  );
}
