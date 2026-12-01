import { PageSection } from "@/shared/components/page-section";
import Image from "next/image";
import type { Product } from "../content";
import { SectionHeading } from "./section-heading";

interface ProductProjectsProps {
  product: Product;
}

const LABEL_CLASS = "text-label-sm font-semibold tracking-[0.08em] uppercase";

export function ProductProjects({ product }: ProductProjectsProps) {
  const { projects } = product.detail;

  if (!projects) {
    return null;
  }

  return (
    <PageSection className="py-16">
      <div className="mb-8">
        <SectionHeading size="lg">Dự án đã giao</SectionHeading>
      </div>
      <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {projects.map((project) => (
          <li key={project.client}>
            <article className="flex flex-col gap-2">
              {project.image && (
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-container">
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    fill
                    sizes="(min-width: 1280px) 26rem, (min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="flex flex-col gap-1 border-t border-outline-variant pt-2">
                <div className="flex items-center justify-between gap-4">
                  <span className={`text-on-surface-variant ${LABEL_CLASS}`}>{project.client}</span>
                  <span className={`text-primary ${LABEL_CLASS}`}>{project.quantity}</span>
                </div>
                <h3 className="text-headline-sm font-medium">{project.title}</h3>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </PageSection>
  );
}
