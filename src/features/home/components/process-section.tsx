import { PROCESS_STEPS } from "@/features/home/content";
import { PageSection } from "@/shared/components/page-section";

export function ProcessSection() {
  return (
    <PageSection id="quy-trinh" className="py-16">
      <div className="mb-8 flex flex-col gap-1">
        <h2 className="font-heading text-headline-lg-mobile text-balance md:text-headline-lg">
          Từ bản vẽ đến thành phẩm
        </h2>
      </div>

      <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {PROCESS_STEPS.map((step) => (
          <li
            key={step.step}
            className="flex flex-col gap-2 border-t border-on-surface pt-4"
          >
            <span className="text-label-lg font-medium tracking-[0.04em] text-primary uppercase">
              {step.step}. {step.title}
            </span>
            <p className="text-body-sm text-on-surface-variant">{step.description}</p>
          </li>
        ))}
      </ol>
    </PageSection>
  );
}
