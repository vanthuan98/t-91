import { CLIENT_LOGOS } from "@/features/home/content";
import { PageSection } from "@/shared/components/page-section";

export function ClientStrip() {
  return (
    <PageSection className="py-8">
      <ul className="grid w-full grid-cols-2 items-center gap-8 sm:grid-cols-3 lg:grid-cols-6">
        {CLIENT_LOGOS.map((name) => (
          <li
            key={name}
            className="text-headline-sm font-medium tracking-tight text-on-surface-variant/70 uppercase"
          >
            {name}
          </li>
        ))}
      </ul>
    </PageSection>
  );
}
