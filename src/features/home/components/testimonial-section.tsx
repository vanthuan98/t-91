import { TESTIMONIAL } from "@/features/home/content";
import { PageSection } from "@/shared/components/page-section";

export function TestimonialSection() {
  return (
    <PageSection id="ve-t91" className="py-16">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-9">
          <blockquote className="font-heading text-headline-lg-mobile text-balance md:text-headline-lg">
            {TESTIMONIAL.quote}
          </blockquote>
          <footer className="flex items-center gap-4 border-t border-outline-variant pt-4">
            <div className="flex flex-col">
              <cite className="text-headline-sm font-medium not-italic">
                {TESTIMONIAL.author}
              </cite>
              <span className="text-label-sm font-semibold tracking-[0.08em] text-on-surface-variant uppercase">
                {TESTIMONIAL.role}
              </span>
            </div>
          </footer>
        </div>
      </div>
    </PageSection>
  );
}
