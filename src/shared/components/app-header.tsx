"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Container } from "./container";
import { MainNav, PRODUCT_NAV_LINKS } from "./main-nav";

export function AppHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close the mobile menu on outside click and Escape; listeners exist only while it is open.
  useEffect(() => {
    if (!isMenuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setIsMenuOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      toggleRef.current?.focus();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-outline-variant bg-surface-container-low/95 backdrop-blur-md"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-60 focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Bỏ qua điều hướng
      </a>
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          onClick={closeMenu}
          className="shrink-0 text-headline-sm font-medium tracking-tight uppercase"
        >
          T91
        </Link>

        <MainNav className="hidden lg:flex" />

        <div className="flex items-center gap-3">
          <Link
            href="/#bao-gia"
            className="hidden items-center justify-center bg-primary px-4 py-2 text-label-lg font-medium tracking-[0.04em] text-primary-foreground uppercase transition-colors hover:bg-primary-strong sm:inline-flex"
          >
            Nhận báo giá
          </Link>
          <button
            ref={toggleRef}
            type="button"
            aria-label={isMenuOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex size-10 items-center justify-center text-on-surface transition-colors hover:text-primary lg:hidden"
          >
            {isMenuOpen ? (
              <X aria-hidden="true" className="size-6" />
            ) : (
              <Menu aria-hidden="true" className="size-6" />
            )}
          </button>
        </div>
      </Container>

      {isMenuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-outline-variant bg-surface px-4 py-5 lg:hidden"
        >
          <nav aria-label="Điều hướng di động" className="flex flex-col gap-4">
            <p className="text-label-sm font-semibold tracking-[0.08em] text-on-surface-variant uppercase">
              Sản phẩm
            </p>
            <ul className="flex flex-col gap-3">
              {PRODUCT_NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className="text-body-md text-on-surface transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/#bao-gia"
              onClick={closeMenu}
              className="mt-4 inline-flex items-center justify-center bg-primary px-4 py-3 text-label-lg font-medium tracking-[0.04em] text-primary-foreground uppercase transition-colors hover:bg-primary-strong"
            >
              Nhận báo giá
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
