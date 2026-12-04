import { useState } from "react";
import { Expand } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { photos, type Photo } from "@/content/images";
import { site } from "@/content/site";

interface Space {
  name: string;
  note: string;
  photo: Photo;
  /** Grid placement and shape on large screens */
  className: string;
  position?: string;
}

const spaces: Space[] = [
  {
    name: "Strength floor",
    note: "Power racks, cables and plate-loaded stations.",
    photo: photos.strengthFloor,
    className: "lg:col-span-7 aspect-[4/3] lg:aspect-auto lg:h-[34rem]",
    position: "50% 45%",
  },
  {
    name: "Functional studio",
    note: "Turf, mats, wall bars and a heavy bag.",
    photo: photos.studio,
    className: "lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:h-[34rem]",
    position: "50% 50%",
  },
  {
    name: "Recovery room",
    note: "A quiet room for after the session.",
    photo: photos.recoveryRoom,
    // A tall room: phones get a taller tile so the whole room is in the frame
    className: "lg:col-span-4 aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:h-[28rem]",
    position: "50% 60%",
  },
  {
    name: "Free weights",
    note: "Benches and a full run of dumbbells.",
    photo: photos.weightsFloor,
    className: "lg:col-span-8 aspect-[4/3] lg:aspect-auto lg:h-[28rem]",
    position: "50% 36%",
  },
];

export function Facilities() {
  const [active, setActive] = useState<Space | null>(null);

  return (
    <section id="facilities" className="section border-t border-border bg-card">
      <div className="container">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Facilities</p>
            <h2 className="heading-xl mt-6">{site.facilities.heading}</h2>
          </div>
          <p className="max-w-sm text-lg text-muted-foreground md:text-right">{site.facilities.intro}</p>
        </Reveal>

        <ul className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-12">
          {spaces.map((space, index) => (
            <Reveal as="li" key={space.name} className={cn("list-none", space.className)} delay={(index % 2) * 100}>
              <button
                type="button"
                onClick={() => setActive(space)}
                className="group relative block h-full w-full overflow-hidden bg-secondary text-left"
                aria-label={`${space.name}: view larger photo`}
              >
                <img
                  src={space.photo.src}
                  srcSet={space.photo.srcSet}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  alt={space.photo.alt}
                  width={space.photo.width}
                  height={space.photo.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  style={{ objectPosition: space.position }}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1/2"
                  style={{
                    background: "linear-gradient(to top, hsl(var(--background) / 0.92), hsl(var(--background) / 0))",
                  }}
                />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-7">
                  <span>
                    <span className="block text-xs font-medium tracking-[0.2em] text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-1 block font-display text-3xl font-semibold uppercase leading-none md:text-4xl">
                      {space.name}
                    </span>
                    <span className="mt-2 block text-[0.9375rem] text-foreground/75">{space.note}</span>
                  </span>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-foreground/30 transition-colors duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12">
          <h3 className="font-display text-2xl font-semibold uppercase lg:col-span-4">What is on the floor</h3>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {site.facilities.amenities.map((item) => (
              <li key={item} className="flex items-baseline gap-4 border-b border-border py-4 text-foreground/90">
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 -translate-y-0.5 bg-primary" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Dialog open={active !== null} onOpenChange={(isOpen) => !isOpen && setActive(null)}>
        <DialogContent className="max-h-[92vh] w-[calc(100vw-1.5rem)] max-w-4xl gap-0 overflow-y-auto border-border bg-background p-0">
          {active && (
            <>
              <img
                src={active.photo.src}
                alt={active.photo.alt}
                width={active.photo.width}
                height={active.photo.height}
                className="max-h-[76vh] w-full bg-secondary object-contain"
              />
              <div className="p-5 md:p-6">
                <DialogTitle className="font-display text-2xl font-semibold uppercase tracking-normal">
                  {active.name}
                </DialogTitle>
                <DialogDescription className="mt-1 text-base text-muted-foreground">{active.note}</DialogDescription>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
