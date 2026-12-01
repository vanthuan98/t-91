import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/**
 * Centers content and caps its width at `--container-page` so wide screens keep
 * a readable line length; also owns the site-wide horizontal gutter.
 */
export function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-page px-4 md:px-8 lg:px-12", className)}>
      {children}
    </div>
  );
}
