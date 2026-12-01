import type { ReactNode } from "react";

interface SectionHeadingProps {
  children: ReactNode;
  /** Small uppercase note aligned right, e.g. "Đơn vị: cm". */
  note?: string;
  size?: "md" | "lg";
}

const SIZE_CLASSES = {
  md: "text-headline-md",
  lg: "text-headline-lg-mobile md:text-headline-lg",
} as const;

export function SectionHeading({ children, note, size = "md" }: SectionHeadingProps) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-on-surface pb-2">
      <h2 className={`font-heading text-balance ${SIZE_CLASSES[size]}`}>{children}</h2>
      {note && (
        <span className="shrink-0 text-label-sm font-semibold tracking-[0.08em] text-on-surface-variant uppercase">
          {note}
        </span>
      )}
    </div>
  );
}
