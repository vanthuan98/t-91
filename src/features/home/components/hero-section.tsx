import { PageSection } from "@/shared/components/page-section";
import { ActionLink } from "@/shared/components/action-link";
import Image from "next/image";

const HERO_IMAGE = {
  src: "/images/t91/hero.jpg",
  alt: "Nhân viên doanh nghiệp mặc áo thun đồng phục navy trong không gian studio sáng tự nhiên",
  width: 512,
  height: 279,
} as const;

export function HeroSection() {
  return (
    <PageSection className="pt-8 pb-16 lg:pt-8 lg:pb-16">
      <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-8 pb-4 lg:col-span-7 lg:pb-16">
          <h1 className="max-w-3xl font-heading text-display-xl-mobile text-balance md:text-display-xl">
            Hình ảnh doanh nghiệp bắt đầu từ chiếc áo.
          </h1>
          <p className="max-w-xl text-body-lg text-on-surface-variant">
            Giải pháp đồng phục doanh nghiệp và trang phục thể thao thi đấu thiết kế riêng, sản xuất
            trực tiếp tại xưởng với chuẩn mực hoàn thiện châu Âu.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <ActionLink href="/#bao-gia">Nhận báo giá</ActionLink>
            <ActionLink href="/#san-pham" variant="outline">
              Xem sản phẩm
            </ActionLink>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-container">
            <Image
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              width={HERO_IMAGE.width}
              height={HERO_IMAGE.height}
              priority
              sizes="(min-width: 1280px) 34rem, (min-width: 1024px) 40vw, 100vw"
              className="size-full object-cover object-[50%_30%]"
            />
          </div>
        </div>
      </div>
    </PageSection>
  );
}
