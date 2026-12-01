import { CONTACT } from "@/features/home/content";
import { QuoteForm } from "./quote-form";
import { PageSection } from "@/shared/components/page-section";

export function QuoteSection() {
  return (
    <PageSection id="bao-gia" className="py-16">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-8 lg:col-span-5">
          <div className="flex flex-col gap-4">
            <h2 className="font-heading text-headline-lg-mobile text-balance md:text-headline-lg">
              Nhận báo giá &amp; mẫu vải miễn phí
            </h2>
            <p className="text-body-md text-on-surface-variant">
              Để lại thông tin dự kiến, chuyên viên tư vấn của T91 sẽ liên hệ và gửi bộ mẫu vải thực
              tế đến văn phòng của bạn.
            </p>
          </div>

          <div className="flex flex-col gap-4 border-t border-outline-variant pt-8">
            <div className="flex flex-col gap-1">
              <span className="text-label-sm font-semibold tracking-[0.08em] text-on-surface-variant uppercase">
                Hotline &amp; Zalo
              </span>
              <a
                href={CONTACT.hotlineHref}
                className="text-headline-sm font-medium transition-colors hover:text-primary"
              >
                {CONTACT.hotline}
              </a>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-body-sm text-on-surface">{CONTACT.address}</p>
              <p className="text-body-sm text-on-surface-variant">{CONTACT.hours}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 lg:pl-8">
          <QuoteForm />
        </div>
      </div>
    </PageSection>
  );
}
