import { ArrowRight, Phone } from "lucide-react";
import { logo, photos } from "@/content/images";
import { site } from "@/content/site";

export function Hero() {
  const photo = photos.strengthFloor;

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden">
      {/* The gym itself is the backdrop. Shading sits only where text needs it.
          Phones: the photo fills the top of the screen and the text starts on its lower edge.
          Wider screens: the photo fills the whole section. */}
      <img
        src={photo.src}
        srcSet={photo.srcSet}
        sizes="(min-width: 768px) 100vw, 140vw"
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        // @ts-expect-error fetchpriority is valid HTML but missing from React 18's types
        fetchpriority="high"
        decoding="async"
        className="absolute inset-x-0 top-0 -z-20 h-[66svh] w-full object-cover object-[62%_50%] md:h-full md:object-[60%_42%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[66svh] md:hidden"
        style={{
          background:
            "linear-gradient(to bottom, hsl(var(--background) / 0.6) 0%, hsl(var(--background) / 0) 20%, hsl(var(--background) / 0) 50%, hsl(var(--background) / 0.85) 82%, hsl(var(--background)) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden md:block"
        style={{
          background:
            "linear-gradient(to top, hsl(var(--background)) 0%, hsl(var(--background) / 0.82) 22%, hsl(var(--background) / 0.3) 52%, hsl(var(--background) / 0) 72%), linear-gradient(to bottom, hsl(var(--background) / 0.65) 0%, hsl(var(--background) / 0) 18%)",
        }}
      />

      <div className="container pb-10 pt-[38svh] md:pb-14 md:pt-40">
        {/* The club badge: above the text on phones, beside it on wider screens */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
          <img
            src={logo.large}
            srcSet={`${logo.medium} 192w, ${logo.large} 384w, ${logo.xlarge} 512w`}
            sizes="(min-width: 1024px) 15rem, (min-width: 768px) 11rem, 6rem"
            alt={`${site.name} logo`}
            width={240}
            height={240}
            decoding="async"
            className="h-24 w-24 shrink-0 drop-shadow-[0_6px_28px_rgba(0,0,0,0.6)] md:order-last md:h-44 md:w-44 lg:h-60 lg:w-60"
          />

          <div>
            <p className="eyebrow [text-shadow:0_1px_12px_hsl(var(--background))]">{site.hero.eyebrow}</p>
            <h1
              className="mt-5 max-w-[14ch] font-bold [text-shadow:0_2px_28px_hsl(var(--background)/0.55)]"
              style={{ fontSize: "clamp(3.25rem, 10.5vw, 8.75rem)", lineHeight: 0.86 }}
            >
              {site.hero.headline}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-foreground/85 md:text-xl">{site.hero.body}</p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={site.enquiryUrl} className="btn btn-primary">
                Book a visit
                <ArrowRight className="btn-arrow" aria-hidden="true" />
              </a>
              <a href={`tel:${site.phone.tel}`} className="btn btn-outline">
                <Phone aria-hidden="true" />
                Call {site.phone.display}
              </a>
            </div>
          </div>
        </div>

        <dl className="mt-12 grid gap-x-10 gap-y-5 border-t border-foreground/15 pt-6 text-[0.9375rem] sm:grid-cols-3 md:mt-16">
          <div>
            <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Find us</dt>
            <dd className="mt-1.5 font-medium">
              {site.address.line1}, {site.address.line2}
            </dd>
          </div>
          {site.hours.map((row) => (
            <div key={row.days}>
              <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{row.days}</dt>
              <dd className="mt-1.5 font-medium">{row.time}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
