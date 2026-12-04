import { logo } from "@/content/images";
import { mapsLink, site, whatsappLink } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" className="group inline-flex items-center gap-5" aria-label={`${site.name}, back to top`}>
              <img
                src={logo.medium}
                srcSet={`${logo.medium} 1x, ${logo.large} 2x`}
                alt=""
                width={112}
                height={112}
                loading="lazy"
                className="h-24 w-24 shrink-0 md:h-28 md:w-28"
              />
              <span className="font-display text-3xl font-semibold uppercase leading-none transition-colors duration-200 group-hover:text-primary group-focus-visible:text-primary motion-reduce:transition-none">
                The Strength Club
              </span>
            </a>
            <p className="mt-5 max-w-sm text-muted-foreground">
              {site.address.line1}, {site.address.line2}, {site.address.line3}.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="text-xs font-medium tracking-[0.2em] text-muted-foreground [font-family:inherit]">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="link pb-0.5">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={site.enquiryUrl} className="link pb-0.5">
                  Join
                </a>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="text-xs font-medium tracking-[0.2em] text-muted-foreground [font-family:inherit]">
              Get in touch
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href={`tel:${site.phone.tel}`} className="link pb-0.5">
                  +91 {site.phone.display}
                </a>
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link pb-0.5">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="link break-all pb-0.5">
                  {site.email}
                </a>
              </li>
              <li>
                <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="link pb-0.5">
                  Directions
                </a>
              </li>
            </ul>
            <p className="mt-5 text-[0.9375rem] text-muted-foreground">{site.hoursShort}</p>
          </div>
        </div>

        <div className="mt-14 border-t border-border pt-6 text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
