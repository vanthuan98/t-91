import Link from "next/link";
import type { ComponentProps } from "react";

type ActionLinkVariant = "primary" | "outline";

interface ActionLinkProps extends ComponentProps<typeof Link> {
  variant?: ActionLinkVariant;
}

const BASE_CLASSES =
  "inline-flex items-center justify-center px-8 py-4 text-label-lg font-medium tracking-[0.04em] uppercase transition-colors";

const VARIANT_CLASSES: Record<ActionLinkVariant, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-primary-strong",
  outline: "border border-on-surface text-on-surface hover:bg-on-surface hover:text-surface",
};

/** T91 call-to-action link: sharp corners, uppercase label, hairline outline. */
export function ActionLink({ variant = "primary", className, ...props }: ActionLinkProps) {
  return (
    <Link
      className={[BASE_CLASSES, VARIANT_CLASSES[variant], className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}
