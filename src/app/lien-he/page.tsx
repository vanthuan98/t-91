import { ContactDetails } from "@/features/contact/components/contact-details";
import { QuoteForm } from "@/features/home/components/quote-form";
import { Breadcrumb } from "@/shared/components/breadcrumb";
import { PageSection } from "@/shared/components/page-section";
import type { Metadata } from "next";

const INTRO =
  "Tư vấn trực tiếp về chất liệu vải, định lượng GSM, kỹ thuật in thêu và tiến độ sản xuất cho doanh nghiệp và đội nhóm.";

export const metadata: Metadata = {
  title: "Liên hệ & Nhận báo giá",
  description: INTRO,
};

export default function ContactPage() {
  return (
    <PageSection className="pt-8 pb-16" bordered={false}>
      <div className="flex flex-col gap-4 border-b border-outline-variant pb-8">
        <Breadcrumb items={[{ label: "Trang chủ", href: "/" }, { label: "Liên hệ" }]} />
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <h1 className="font-heading text-display-xl-mobile text-balance md:text-display-xl lg:col-span-8">
            Liên hệ &amp; Nhận báo giá
          </h1>
          <p className="text-body-md text-on-surface-variant lg:col-span-4">{INTRO}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-12 pt-16 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          <ContactDetails />
        </div>
        <div className="flex flex-col gap-4 lg:col-span-7 lg:pl-8">
          <div className="flex flex-col gap-1">
            <h2 className="font-heading text-headline-md">Gửi thông tin đặt may</h2>
            <p className="text-body-sm text-on-surface-variant">
              Phản hồi chi tiết kèm bảng thông số vải và báo giá trong vòng 2 giờ làm việc.
            </p>
          </div>
          <QuoteForm />
        </div>
      </div>
    </PageSection>
  );
}
