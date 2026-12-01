import { PageSection } from "@/shared/components/page-section";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PRODUCTS, productHref } from "../content";
import { SectionHeading } from "./section-heading";

interface RelatedProductsProps {
  currentSlug: string;
}

export function RelatedProducts({ currentSlug }: RelatedProductsProps) {
  const others = PRODUCTS.filter((product) => product.slug !== currentSlug);

  return (
    <PageSection className="py-16" bordered={false}>
      <div className="mb-8">
        <SectionHeading size="lg">Xem thêm mẫu khác</SectionHeading>
      </div>
      <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {others.map((product) => (
          <li key={product.slug}>
            <Link href={productHref(product.slug)} className="group flex flex-col gap-2">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-container">
                <Image
                  src={product.image.src}
                  alt={product.image.alt}
                  fill
                  sizes="(min-width: 1280px) 40rem, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-outline-variant pt-2">
                <div className="flex flex-col gap-1">
                  <span className="text-label-sm font-semibold tracking-[0.08em] text-on-surface-variant uppercase">
                    {product.sku}
                  </span>
                  <h3 className="font-heading text-headline-md transition-colors group-hover:text-primary">
                    {product.name}
                  </h3>
                </div>
                <ArrowRight
                  aria-hidden="true"
                  className="size-6 shrink-0 transition-colors group-hover:text-primary"
                />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </PageSection>
  );
}
