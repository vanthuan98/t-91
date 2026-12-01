import { cn } from "@/lib/utils";
import { PRODUCTS, productHref, type Product } from "@/features/products/content";
import { PageSection } from "@/shared/components/page-section";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  item: Product;
  imageClassName: string;
  sizes: string;
}

function ProductImage({
  item,
  imageClassName,
  sizes,
}: Pick<ProductCardProps, "item" | "imageClassName" | "sizes">) {
  return (
    <div className={cn("relative overflow-hidden bg-surface-container", imageClassName)}>
      <Image
        src={item.image.src}
        alt={item.image.alt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
      />
    </div>
  );
}

export function ProductHighlights() {
  const [corporateTee, sportsJersey, corporatePolo] = PRODUCTS;

  return (
    <PageSection id="san-pham" className="py-16">
      <div className="mb-8 flex flex-col gap-4 border-b border-outline-variant pb-8 md:flex-row md:items-end md:justify-between">
        <h2 className="font-heading text-headline-lg-mobile text-balance md:text-headline-lg">
          Sản phẩm may đo theo yêu cầu
        </h2>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <Link
          id={corporateTee.slug}
          href={productHref(corporateTee.slug)}
          className="group flex scroll-mt-24 flex-col lg:col-span-6"
        >
          <ProductImage
            item={corporateTee}
            imageClassName="mb-4 aspect-[4/3] w-full"
            sizes="(min-width: 1280px) 40rem, (min-width: 1024px) 50vw, 100vw"
          />
          <div className="flex items-start justify-between gap-6 border-t border-outline-variant pt-4">
            <div className="flex flex-col gap-1">
              <span className="text-label-sm font-semibold tracking-[0.08em] text-on-surface-variant uppercase">
                {corporateTee.sku}
              </span>
              <h3 className="font-heading text-headline-md transition-colors group-hover:text-primary">
                {corporateTee.name}
              </h3>
              <p className="text-body-md text-on-surface-variant">{corporateTee.description}</p>
            </div>
            <ArrowUpRight
              aria-hidden="true"
              className="mt-1 size-6 shrink-0 transition-colors group-hover:text-primary"
            />
          </div>
        </Link>

        <div className="flex flex-col gap-16 lg:col-span-6 lg:pl-8">
          <Link
            id={sportsJersey.slug}
            href={productHref(sportsJersey.slug)}
            className="group grid scroll-mt-24 grid-cols-1 items-center gap-6 sm:grid-cols-12"
          >
            <ProductImage
              item={sportsJersey}
              imageClassName="aspect-square sm:col-span-6"
              sizes="(min-width: 1280px) 20rem, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            />
            <div className="flex items-start justify-between gap-6 border-t border-outline-variant pt-2 sm:col-span-6 sm:border-t-0 sm:pt-0">
              <div className="flex flex-col gap-1">
                <span className="text-label-sm font-semibold tracking-[0.08em] text-on-surface-variant uppercase">
                  {sportsJersey.sku}
                </span>
                <h3 className="text-headline-sm font-medium transition-colors group-hover:text-primary">
                  {sportsJersey.name}
                </h3>
                <p className="text-body-sm text-on-surface-variant">{sportsJersey.description}</p>
              </div>
              <ArrowUpRight
                aria-hidden="true"
                className="mt-1 size-6 shrink-0 transition-colors group-hover:text-primary"
              />
            </div>
          </Link>

          <Link
            id={corporatePolo.slug}
            href={productHref(corporatePolo.slug)}
            className="group flex scroll-mt-24 flex-col border-t border-outline-variant pt-8"
          >
            <ProductImage
              item={corporatePolo}
              imageClassName="mb-4 aspect-[16/9] w-full"
              sizes="(min-width: 1280px) 40rem, (min-width: 1024px) 50vw, 100vw"
            />
            <div className="flex items-start justify-between gap-6">
              <div className="flex flex-col gap-1">
                <span className="text-label-sm font-semibold tracking-[0.08em] text-on-surface-variant uppercase">
                  {corporatePolo.sku}
                </span>
                <h3 className="text-headline-sm font-medium transition-colors group-hover:text-primary">
                  {corporatePolo.name}
                </h3>
                <p className="text-body-sm text-on-surface-variant">{corporatePolo.description}</p>
              </div>
              <ArrowUpRight
                aria-hidden="true"
                className="mt-1 size-6 shrink-0 transition-colors group-hover:text-primary"
              />
            </div>
          </Link>
        </div>
      </div>
    </PageSection>
  );
}
