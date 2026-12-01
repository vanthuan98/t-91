import { ADVANTAGES } from "@/features/home/content";
import { PageSection } from "@/shared/components/page-section";

export function AdvantagesSection() {
  return (
    <PageSection id="nang-luc-xuong" className="py-16">
      <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-1 lg:col-span-4">
          <h2 className="font-heading text-headline-lg-mobile text-balance md:text-headline-lg">
            Vì sao doanh nghiệp chọn chúng tôi
          </h2>
        </div>
        <div className="flex items-end lg:col-span-8">
          <p className="max-w-2xl text-body-md text-on-surface-variant">
            Kiểm soát toàn bộ chuỗi cung ứng từ sợi vải đến đường kim mũi chỉ cuối cùng, đảm bảo sự
            đồng nhất tuyệt đối cho từng đơn hàng B2B.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 border-t border-l border-outline-variant md:grid-cols-2 lg:grid-cols-3">
        {ADVANTAGES.map((advantage) => (
          <div
            key={advantage.number}
            className="flex flex-col gap-2 border-r border-b border-outline-variant p-8"
          >
            <span className="text-label-sm font-semibold tracking-[0.08em] text-primary uppercase">
              {advantage.number}
            </span>
            <h3 className="text-headline-sm font-medium">{advantage.title}</h3>
            <p className="text-body-sm text-on-surface-variant">{advantage.description}</p>
          </div>
        ))}
      </div>
    </PageSection>
  );
}
