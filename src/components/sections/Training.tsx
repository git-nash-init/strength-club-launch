import { ArrowRight } from "lucide-react";
import { ImageSlot } from "@/components/ImageSlot";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { site, whatsappLink } from "@/content/site";

export function Training() {
  return (
    <section id="training" className="section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Training</p>
          <h2 className="heading-xl mt-6">{site.training.heading}</h2>
        </Reveal>

        <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-28">
          {site.training.options.map((option, index) => {
            const flipped = index % 2 === 1;
            return (
              <article key={option.id} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <Reveal className={cn("lg:col-span-6", flipped && "lg:order-2")}>
                  <ImageSlot
                    slot={option.slot}
                    className="aspect-[4/5] w-full sm:aspect-[3/2] lg:aspect-[4/5]"
                    sizes="(min-width: 1024px) 45vw, 100vw"
                  />
                </Reveal>

                <Reveal className={cn("lg:col-span-6", flipped ? "lg:order-1 lg:pr-8" : "lg:pl-8")} delay={120}>
                  <p className="font-display text-xl font-semibold text-primary">
                    {String(index + 1).padStart(2, "0")}
                    <span className="text-muted-foreground"> / {String(site.training.options.length).padStart(2, "0")}</span>
                  </p>
                  <h3 className="heading-lg mt-3">{option.title}</h3>
                  <p className="mt-5 max-w-lg text-lg text-muted-foreground">{option.body}</p>
                  <ul className="mt-8 max-w-lg border-t border-border">
                    {option.points.map((point) => (
                      <li key={point} className="border-b border-border py-4 font-medium">
                        {point}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={whatsappLink(`Hi, I would like to know more about ${option.title.toLowerCase()} at The Strength Club.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-8 inline-flex items-center gap-2.5 text-[0.9375rem] font-semibold uppercase tracking-[0.08em] text-primary"
                  >
                    <span className="link pb-1">Ask about {option.title.toLowerCase()}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                    <span className="sr-only">(opens WhatsApp)</span>
                  </a>
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
