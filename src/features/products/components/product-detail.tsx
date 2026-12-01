import { Breadcrumb } from "@/shared/components/breadcrumb";
import { PageSection } from "@/shared/components/page-section";
import { notFound } from "next/navigation";
import { getProductBySlug } from "../content";
import { ProductCareFaq } from "./product-care-faq";
import { ProductGallery } from "./product-gallery";
import { ProductInfo } from "./product-info";
import { ProductProjects } from "./product-projects";
import { ProductSpecs } from "./product-specs";
import { RelatedProducts } from "./related-products";

interface ProductDetailProps {
  params: Promise<{ slug: string }>;
}

export async function ProductDetail({ params }: ProductDetailProps) {
  const product = getProductBySlug((await params).slug);

  if (!product) {
    notFound();
  }

  const gallery = product.detail.gallery ?? [{ ...product.image, caption: product.sku }];

  return (
    <>
      <PageSection className="py-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Breadcrumb
            items={[
              { label: "Trang chủ", href: "/" },
              { label: "Sản phẩm", href: "/#san-pham" },
              { label: product.name },
            ]}
          />
          {product.detail.code && (
            <span className="text-label-sm font-semibold tracking-[0.08em] text-on-surface-variant uppercase">
              SKU: {product.detail.code}
            </span>
          )}
        </div>
      </PageSection>

      <PageSection className="py-8 lg:py-16">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ProductGallery images={gallery} />
          </div>
          <div className="lg:col-span-5">
            <ProductInfo product={product} />
          </div>
        </div>
      </PageSection>

      <ProductSpecs product={product} />
      <ProductCareFaq product={product} />
      <ProductProjects product={product} />
      <RelatedProducts currentSlug={product.slug} />
    </>
  );
}
