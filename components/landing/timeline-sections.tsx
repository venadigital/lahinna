import type { LandingSection } from "@/lib/canonical-content";
import { InvestmentPricingCard } from "@/components/ui/investment-pricing-card";
import { MagicText } from "@/components/ui/magic-text";
import { Timeline, type TimelineEntry } from "@/components/ui/timeline";

type TimelineSectionsProps = {
  sections: readonly LandingSection[];
};

function renderSectionContent(section: LandingSection) {
  return (
    <div className="space-y-3 text-[0.98rem] leading-relaxed text-slate-100">
      {section.content.map((item, index) => {
        if (item.type === "subheading") {
          return (
            <h3
              key={`${section.id}-${index}`}
              className="font-heading text-xl leading-tight text-white md:text-2xl"
            >
              {item.text}
            </h3>
          );
        }

        if (item.type === "paragraph") {
          return (
            <MagicText
              key={`${section.id}-${index}`}
              text={item.text}
              className="p-0"
              wordClassName="font-medium"
            />
          );
        }

        return (
          <ul
            key={`${section.id}-${index}`}
            className="ml-5 list-disc space-y-2 marker:text-primary"
          >
            {item.items.map((bullet) => (
              <li key={`${section.id}-${bullet}`}>
                <MagicText
                  text={bullet}
                  className="p-0"
                  wordClassName="font-medium"
                />
              </li>
            ))}
          </ul>
        );
      })}
    </div>
  );
}

function extractLiteralLines(section: LandingSection): string[] {
  const lines: string[] = [];
  section.content.forEach((item) => {
    if (item.type === "paragraph" || item.type === "subheading") {
      lines.push(item.text);
      return;
    }
    lines.push(...item.items);
  });
  return lines;
}

export function TimelineSections({ sections }: TimelineSectionsProps) {
  const data: TimelineEntry[] = sections.map((section) => ({
    id: section.id,
    title: section.heading,
    content:
      section.id === "inversion" ? (
        <InvestmentPricingCard
          heading={section.heading}
          lines={extractLiteralLines(section)}
        />
      ) : (
        renderSectionContent(section)
      ),
  }));

  return <Timeline data={data} />;
}
