import { ProductDetail } from "@/features/products/components/product-detail";
import { PRODUCTS, getProductBySlug } from "@/features/products/content";
import type { Metadata } from "next";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

// Only the slugs below are built; anything else is a real 404 (required by static export).
export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = getProductBySlug((await params).slug);

  return product ? { title: product.name, description: product.description } : {};
}

export default function ProductPage({ params }: ProductPageProps) {
  return <ProductDetail params={params} />;
}
