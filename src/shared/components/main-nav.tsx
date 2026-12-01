"use client";

import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

interface NavLink {
  href: string;
  label: string;
}

export const PRODUCT_NAV_LINKS: readonly NavLink[] = [
  { href: "/san-pham/ao-thun", label: "Áo thun đồng phục công ty" },
  { href: "/san-pham/ao-the-thao", label: "Áo thể thao thi đấu" },
  { href: "/san-pham/ao-polo", label: "Áo polo đồng phục" },
];

const CONTACT_LINK: NavLink = { href: "/lien-he", label: "Liên hệ" };

interface MainNavProps {
  className?: string;
  onNavigate?: () => void;
}

export function MainNav({ className, onNavigate }: MainNavProps) {
  const pathname = usePathname();
  const currentFor = (href: string) => (pathname === href ? "page" : undefined);
  const dropdownRef = useRef<HTMLDetailsElement>(null);

  // Native <details> never closes on its own: close it on outside click and Escape.
  useEffect(() => {
    const close = (event: PointerEvent | KeyboardEvent) => {
      const dropdown = dropdownRef.current;
      if (!dropdown?.open) return;

      if (event instanceof KeyboardEvent) {
        if (event.key !== "Escape") return;
        dropdown.open = false;
        dropdown.querySelector("summary")?.focus();
        return;
      }

      if (!dropdown.contains(event.target as Node)) {
        dropdown.open = false;
      }
    };

    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  const handleItemClick = () => {
    if (dropdownRef.current) dropdownRef.current.open = false;
    onNavigate?.();
  };

  return (
    <nav aria-label="Điều hướng chính" className={cn("items-center gap-8", className)}>
      <details ref={dropdownRef} className="group relative">
        <summary className="flex cursor-pointer list-none items-center gap-1 py-2 text-label-lg font-medium tracking-[0.04em] text-on-surface-variant uppercase transition-colors hover:text-on-surface [&::-webkit-details-marker]:hidden">
          Sản phẩm
          <ChevronDown
            aria-hidden="true"
            className="size-4 transition-transform group-open:rotate-180"
          />
        </summary>
        <div className="absolute top-full left-0 z-50 w-64 pt-1">
          <div className="flex flex-col gap-1 border border-outline-variant bg-surface p-2">
            {PRODUCT_NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={handleItemClick}
                aria-current={currentFor(link.href)}
                className="px-2 py-1.5 text-body-sm text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface aria-[current=page]:font-semibold aria-[current=page]:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </details>
      <Link
        href={CONTACT_LINK.href}
        onClick={onNavigate}
        aria-current={currentFor(CONTACT_LINK.href)}
        className="py-2 text-label-lg font-medium tracking-[0.04em] text-on-surface-variant uppercase transition-colors hover:text-on-surface aria-[current=page]:text-primary"
      >
        {CONTACT_LINK.label}
      </Link>
    </nav>
  );
}
