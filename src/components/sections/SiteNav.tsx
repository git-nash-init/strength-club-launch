import { useEffect, useState } from "react";
import { Menu, Phone } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { logo } from "@/content/images";
import { site } from "@/content/site";

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        scrolled ? "border-b border-border bg-background/90 backdrop-blur-md" : "border-b border-transparent"
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-primary focus:px-4 focus:py-2 focus:font-semibold focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <div className="container flex h-16 items-center justify-between gap-6 md:h-20">
        <a href="#top" className="group flex items-center gap-3" aria-label={`${site.name}, back to top`}>
          <img
            src={logo.medium}
            srcSet={`${logo.medium} 1x, ${logo.large} 2x`}
            alt=""
            width={60}
            height={60}
            className="h-[3.25rem] w-[3.25rem] drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)] md:h-[3.75rem] md:w-[3.75rem]"
          />
          <span className="font-display text-xl font-semibold uppercase leading-none tracking-wide transition-colors duration-200 group-hover:text-primary group-focus-visible:text-primary motion-reduce:transition-none md:text-2xl">
            The Strength Club
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="link pb-1 text-[0.9375rem] font-medium text-foreground/85 hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-5">
          <a
            href={`tel:${site.phone.tel}`}
            className="hidden items-center gap-2 text-[0.9375rem] font-medium text-foreground/85 hover:text-foreground md:flex"
          >
            <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
            <span className="link pb-0.5">{site.phone.display}</span>
          </a>
          <a href={site.enquiryUrl} className="btn btn-primary hidden min-h-[2.75rem] px-5 sm:inline-flex">
            Join
          </a>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="-mr-2 flex h-11 w-11 items-center justify-center text-foreground lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-full flex-col border-border bg-background sm:max-w-sm">
              <SheetTitle className="font-display text-xl font-semibold uppercase tracking-wide">Menu</SheetTitle>
              <SheetDescription className="sr-only">Site navigation and contact</SheetDescription>
              <nav aria-label="Mobile" className="mt-6 flex flex-col">
                {site.nav.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="border-b border-border py-4 font-display text-3xl font-semibold uppercase"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-3 pb-2">
                <a href={site.enquiryUrl} className="btn btn-primary w-full">
                  Join the club
                </a>
                <a href={`tel:${site.phone.tel}`} className="btn btn-outline w-full">
                  <Phone aria-hidden="true" />
                  Call {site.phone.display}
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
