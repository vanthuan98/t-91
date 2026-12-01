import { PageSection } from "@/shared/components/page-section";
import type { Product } from "../content";
import { SectionHeading } from "./section-heading";

interface ProductSpecsProps {
  product: Product;
}

const LABEL_CLASS =
  "text-label-sm font-semibold tracking-[0.08em] text-on-surface-variant uppercase";

export function ProductSpecs({ product }: ProductSpecsProps) {
  const { specs, sizes } = product.detail;

  if (!specs && !sizes) {
    return null;
  }

  return (
    <PageSection className="py-16">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-6">
        {specs && (
          <div className="flex flex-col gap-4">
            <SectionHeading note="01 / Spec">Thông số kỹ thuật</SectionHeading>
            <dl className="flex flex-col">
              {specs.map((row) => (
                <div
                  key={row.label}
                  className="flex items-start justify-between gap-4 border-b border-outline-variant py-4"
                >
                  <dt className={`shrink-0 ${LABEL_CLASS}`}>{row.label}</dt>
                  <dd className="text-right text-body-md">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {sizes && (
          <div className="flex flex-col gap-4">
            <SectionHeading note="Đơn vị: cm">Bảng thông số kích thước</SectionHeading>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-outline-variant">
                    <th scope="col" className={`py-2 ${LABEL_CLASS}`}>
                      Kích cỡ
                    </th>
                    <th scope="col" className={`py-2 text-right ${LABEL_CLASS}`}>
                      Vòng ngực (cm)
                    </th>
                    <th scope="col" className={`py-2 text-right ${LABEL_CLASS}`}>
                      Chiều dài áo (cm)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sizes.map((row) => (
                    <tr key={row.size} className="border-b border-outline-variant">
                      <th
                        scope="row"
                        className="py-4 text-label-lg font-medium tracking-[0.04em] uppercase"
                      >
                        {row.size}
                      </th>
                      <td className="py-4 text-right text-body-md">{row.chestCm}</td>
                      <td className="py-4 text-right text-body-md">{row.lengthCm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </PageSection>
  );
}
