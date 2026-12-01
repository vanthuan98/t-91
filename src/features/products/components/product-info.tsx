import { CONTACT } from "@/features/home/content";
import { ActionLink } from "@/shared/components/action-link";
import { MessageCircle, Phone } from "lucide-react";
import type { Product } from "../content";

interface ProductInfoProps {
  product: Product;
}

const LABEL_CLASS = "text-label-sm font-semibold tracking-[0.08em] uppercase";
const GROUP_CLASS = "flex flex-col gap-2 border-b border-outline-variant pb-8";
const SECONDARY_CTA_CLASS =
  "inline-flex items-center justify-center gap-1 border border-on-surface px-4 py-2 text-label-lg font-medium tracking-[0.04em] text-on-surface uppercase transition-colors hover:bg-on-surface hover:text-surface";

export function ProductInfo({ product }: ProductInfoProps) {
  const { colors, priceTiers, intro } = product.detail;

  return (
    <div className="flex flex-col gap-8 lg:sticky lg:top-24">
      <div className={GROUP_CLASS}>
        <h1 className="font-heading text-display-xl-mobile text-balance md:text-display-xl">
          {product.name}
        </h1>
        <p className="text-body-lg text-on-surface-variant">{intro ?? product.description}</p>
      </div>

      {colors && (
        <div className={GROUP_CLASS}>
          <h2 className={`text-on-surface ${LABEL_CLASS}`}>Bảng màu tiêu chuẩn</h2>
          <ul className="flex flex-wrap gap-2">
            {colors.map((color) => (
              <li
                key={color.name}
                title={color.name}
                className={`size-10 border border-outline-variant ${color.swatchClass}`}
              >
                <span className="sr-only">{color.name}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {priceTiers && (
        <div className={GROUP_CLASS}>
          <div className="flex items-center justify-between">
            <h2 className={`text-on-surface ${LABEL_CLASS}`}>Bảng giá tham khảo</h2>
            <span className={`text-on-surface-variant ${LABEL_CLASS}`}>Chưa bao gồm VAT</span>
          </div>
          <dl className="flex flex-col border-t border-outline-variant">
            {priceTiers.map((tier) => (
              <div
                key={tier.range}
                className="flex items-center justify-between border-b border-outline-variant py-2"
              >
                <dt className="text-body-sm text-on-surface-variant">{tier.range}</dt>
                <dd>
                  {tier.price ? (
                    <span className="text-headline-sm font-medium">{tier.price}</span>
                  ) : (
                    <span className="text-label-lg font-medium tracking-[0.04em] text-primary uppercase">
                      Liên hệ báo giá
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      <div className="flex flex-col gap-2">
        <ActionLink href="/lien-he" className="w-full">
          Nhận báo giá
        </ActionLink>
        <div className="grid grid-cols-2 gap-2">
          <a href={CONTACT.hotlineHref} className={SECONDARY_CTA_CLASS}>
            <Phone aria-hidden="true" className="size-4" />
            Gọi ngay
          </a>
          <a href={CONTACT.zaloHref} className={SECONDARY_CTA_CLASS}>
            <MessageCircle aria-hidden="true" className="size-4" />
            Zalo
          </a>
        </div>
      </div>
    </div>
  );
}
