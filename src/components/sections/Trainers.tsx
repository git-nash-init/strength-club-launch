import { ImageSlot } from "@/components/ImageSlot";
import { Reveal } from "@/components/Reveal";
import { generatedImage, showSlotGuides } from "@/content/imageSlots";
import { site } from "@/content/site";

/**
 * The coaching team. On the live site a coach is listed once they have a real
 * name (src/content/site.ts) or a photo in src/assets/generated/. While
 * developing, or with ?slots in the address, every slot is shown so the
 * layout can be checked.
 */
export function Trainers() {
  const ready = site.trainers.people.filter((person) => person.name || generatedImage(person.slot));
  const people = showSlotGuides ? site.trainers.people : ready;
  if (people.length === 0) return null;

  return (
    <section id="team" className="section border-t border-border">
      <div className="container">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Coaches</p>
            <h2 className="heading-xl mt-6">{site.trainers.heading}</h2>
          </div>
          <p className="max-w-sm text-lg text-muted-foreground md:text-right">{site.trainers.intro}</p>
        </Reveal>

        <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {people.map((person, index) => (
            <Reveal as="li" key={person.slot} className="list-none" delay={index * 90}>
              <ImageSlot
                slot={person.slot}
                className="aspect-[3/4] w-full"
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                alt={person.name ? `${person.name}${person.role ? `, ${person.role}` : ""}` : "Coach at The Strength Club"}
              />
              {(person.name || person.role) && (
                <div className="mt-5 border-t border-border pt-4">
                  {person.name && (
                    <h3 className="font-display text-2xl font-semibold uppercase leading-none">{person.name}</h3>
                  )}
                  {person.role && <p className="mt-2 text-[0.9375rem] text-muted-foreground">{person.role}</p>}
                </div>
              )}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
