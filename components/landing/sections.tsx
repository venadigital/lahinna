import type { LandingSection } from "@/lib/canonical-content";

type LandingSectionsProps = {
  sections: readonly LandingSection[];
};

export function LandingSections({ sections }: LandingSectionsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="rounded-3xl border border-white/15 bg-white/8 p-5 backdrop-blur-md scroll-mt-20 md:p-7"
        >
          <h2 className="font-heading text-2xl leading-tight tracking-tight text-white md:text-3xl">
            {section.heading}
          </h2>

          <div className="mt-4 space-y-3 text-[0.98rem] leading-relaxed text-slate-100">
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
                return <p key={`${section.id}-${index}`}>{item.text}</p>;
              }

              return (
                <ul
                  key={`${section.id}-${index}`}
                  className="ml-5 list-disc space-y-2 marker:text-primary"
                >
                  {item.items.map((bullet) => (
                    <li key={`${section.id}-${bullet}`}>{bullet}</li>
                  ))}
                </ul>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
