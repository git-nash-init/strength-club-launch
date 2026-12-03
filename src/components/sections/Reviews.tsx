import { Reveal } from "@/components/Reveal";
import { site } from "@/content/site";

/** Member reviews. Not shown until real reviews are added in src/content/site.ts. */
export function Reviews() {
  if (site.reviews.length === 0) return null;

  return (
    <section id="reviews" className="section border-t border-border bg-card">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Members</p>
          <h2 className="heading-xl mt-6">In their words</h2>
        </Reveal>

        <ul className="mt-12 grid gap-x-12 gap-y-12 lg:mt-16 lg:grid-cols-2">
          {site.reviews.map((review, index) => (
            <Reveal as="li" key={review.name + index} className="list-none border-t border-border pt-8" delay={(index % 2) * 100}>
              <figure>
                <blockquote className="text-xl leading-relaxed text-foreground/90">“{review.text}”</blockquote>
                <figcaption className="mt-6 text-[0.9375rem]">
                  <span className="font-semibold">{review.name}</span>
                  {review.source && <span className="text-muted-foreground"> · {review.source}</span>}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
