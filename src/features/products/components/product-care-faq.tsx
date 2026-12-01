import { PageSection } from "@/shared/components/page-section";
import { Plus } from "lucide-react";
import type { Product } from "../content";
import { SectionHeading } from "./section-heading";

interface ProductCareFaqProps {
  product: Product;
}

export function ProductCareFaq({ product }: ProductCareFaqProps) {
  const { care, faqs } = product.detail;

  if (!care && !faqs) {
    return null;
  }

  return (
    <PageSection className="py-16">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-6">
        {care && (
          <div className="flex flex-col gap-4 lg:col-span-5">
            <SectionHeading>Hướng dẫn bảo quản</SectionHeading>
            <ol className="flex flex-col">
              {care.map((tip, index) => (
                <li
                  key={tip}
                  className="flex items-start gap-4 border-b border-outline-variant py-2 last:border-b-0"
                >
                  <span className="text-label-sm font-semibold tracking-[0.08em] text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-body-sm text-on-surface-variant">{tip}</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        {faqs && (
          <div className="flex flex-col gap-4 lg:col-span-7">
            <SectionHeading>Câu hỏi thường gặp</SectionHeading>
            <div className="flex flex-col">
              {faqs.map((faq, index) => (
                // Native <details> gives keyboard + screen-reader support without client JS.
                <details
                  key={faq.question}
                  open={index === 0}
                  className="group border-b border-outline-variant"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-headline-sm font-medium [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <Plus
                      aria-hidden="true"
                      className="size-5 shrink-0 transition-transform group-open:rotate-45"
                    />
                  </summary>
                  <p className="pb-4 text-body-md text-on-surface-variant">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        )}
      </div>
    </PageSection>
  );
}
