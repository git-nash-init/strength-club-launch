import { ImageSlot } from "@/components/ImageSlot";
import { Reveal } from "@/components/Reveal";
import { site } from "@/content/site";

export function About() {
  return (
    <section id="gym" className="section">
      <div className="container">
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">The gym</p>
            <h2 className="heading-xl mt-6 max-w-[16ch]">{site.about.heading}</h2>
            <div className="mt-8 max-w-xl space-y-5 text-lg text-muted-foreground">
              {site.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={120}>
            <ImageSlot slot="detail-weights" className="aspect-[4/5] w-full" sizes="(min-width: 1024px) 38vw, 100vw" />
          </Reveal>
        </div>

        <Reveal>
          <dl className="mt-16 grid border-t border-border sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
            {site.about.facts.map((fact, index) => (
              <div
                key={fact.label}
                className={
                  "border-b border-border py-6 lg:border-b-0 lg:py-8 " +
                  (index > 0 ? "lg:border-l lg:pl-8 " : "") +
                  (index % 2 === 1 ? "sm:max-lg:border-l sm:max-lg:pl-8" : "")
                }
              >
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{fact.label}</dt>
                <dd className="mt-2 font-display text-2xl font-semibold uppercase leading-tight">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
