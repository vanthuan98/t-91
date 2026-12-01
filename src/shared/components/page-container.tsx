import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { Container } from "./container";

interface PageContainerProps {
  children: ReactNode;
  className?: string;
}

/** Consistent horizontal rhythm and vertical spacing for every page. */
export function PageContainer({ children, className }: PageContainerProps) {
  return <Container className={cn("py-10", className)}>{children}</Container>;
}
