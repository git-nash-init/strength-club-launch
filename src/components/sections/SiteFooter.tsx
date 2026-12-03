import { logo } from "@/content/images";
import { mapsLink, site, whatsappLink } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              <img
                src={logo.small}
                srcSet={`${logo.small} 1x, ${logo.medium} 2x`}
                alt=""
                width={56}
                height={56}
                loading="lazy"
                className="h-14 w-14"
              />
              <p className="font-display text-3xl font-semibold uppercase leading-none">The Strength Club</p>
            </div>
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

        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <a href="https://crm.thestrengthclub.in" className="link pb-0.5 hover:text-foreground">
            Staff login
          </a>
        </div>
      </div>
    </footer>
  );
}
