import { CONTACT } from "@/features/home/content";

const LABEL_CLASS =
  "shrink-0 text-label-sm font-semibold tracking-[0.08em] text-on-surface-variant uppercase";
const ROW_CLASS = "flex items-baseline justify-between gap-4 border-b border-outline-variant py-4";
const LINK_CLASS = "text-right text-body-md transition-colors hover:text-primary";

const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent(CONTACT.address)}&output=embed`;

export function ContactDetails() {
  return (
    <div className="flex flex-col gap-8">
      <dl className="flex flex-col">
        <div className={ROW_CLASS}>
          <dt className={LABEL_CLASS}>Hotline</dt>
          <dd>
            <a href={CONTACT.hotlineHref} className={LINK_CLASS}>
              {CONTACT.hotline}
            </a>
          </dd>
        </div>
        <div className={ROW_CLASS}>
          <dt className={LABEL_CLASS}>Zalo Official</dt>
          <dd>
            <a href={CONTACT.zaloHref} className={LINK_CLASS}>
              T91 Official
            </a>
          </dd>
        </div>
        <div className={ROW_CLASS}>
          <dt className={LABEL_CLASS}>Email</dt>
          <dd>
            <a href={CONTACT.emailHref} className={LINK_CLASS}>
              {CONTACT.email}
            </a>
          </dd>
        </div>
        <div className="flex flex-col gap-1 border-b border-outline-variant py-4">
          <dt className={LABEL_CLASS}>Xưởng &amp; Showroom</dt>
          <dd className="text-body-md">{CONTACT.address}</dd>
        </div>
        <div className={ROW_CLASS}>
          <dt className={LABEL_CLASS}>Giờ làm việc</dt>
          <dd className="text-right text-body-md">{CONTACT.hours}</dd>
        </div>
      </dl>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className={LABEL_CLASS}>Bản đồ vị trí</span>
          <span className={LABEL_CLASS}>KCN Tân Bình</span>
        </div>
        <iframe
          title={`Bản đồ: ${CONTACT.address}`}
          src={MAP_SRC}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-64 w-full border border-outline-variant bg-surface-container"
        />
      </div>
    </div>
  );
}
