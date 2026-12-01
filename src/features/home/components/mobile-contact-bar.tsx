import { CONTACT } from "@/features/home/content";

export function MobileContactBar() {
  return (
    <div className="fixed right-4 bottom-4 z-40 flex items-center gap-1 md:hidden">
      <a
        href={CONTACT.zaloHref}
        className="border border-outline-variant bg-surface px-4 py-2 text-label-lg font-medium tracking-[0.04em] text-on-surface uppercase transition-colors hover:bg-on-surface hover:text-surface"
      >
        Zalo
      </a>
      <a
        href={CONTACT.hotlineHref}
        className="bg-primary px-4 py-2 text-label-lg font-medium tracking-[0.04em] text-primary-foreground uppercase transition-colors hover:bg-primary-strong"
      >
        Gọi ngay
      </a>
    </div>
  );
}
