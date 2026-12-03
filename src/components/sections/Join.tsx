import { ArrowRight, QrCode } from "lucide-react";
import { Link } from "react-router-dom";
import { ImageSlot } from "@/components/ImageSlot";
import { Reveal } from "@/components/Reveal";
import { site, whatsappLink } from "@/content/site";

export function Join() {
  return (
    <section id="join" className="relative isolate overflow-hidden border-y border-border">
      <ImageSlot slot="join-banner" className="absolute inset-0 -z-20 h-full w-full" sizes="100vw" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-background/85 md:hidden" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden md:block"
        style={{
          background:
            "linear-gradient(90deg, hsl(var(--background) / 0.95) 0%, hsl(var(--background) / 0.82) 45%, hsl(var(--background) / 0.5) 100%)",
        }}
      />

      <div className="container py-24 md:py-32 lg:py-40">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Join</p>
          <h2 className="mt-6" style={{ fontSize: "clamp(2.75rem, 7vw, 5.5rem)", lineHeight: 0.9 }}>
            {site.join.heading}
          </h2>
          <p className="mt-6 max-w-lg text-lg text-foreground/85">{site.join.body}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={site.enquiryUrl} className="btn btn-primary">
              Leave your details
              <ArrowRight className="btn-arrow" aria-hidden="true" />
            </a>
            <a
              href={whatsappLink("Hi, I would like to visit The Strength Club.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              Message on WhatsApp
              <span className="sr-only">(opens WhatsApp)</span>
            </a>
          </div>

          <Link
            to="/join"
            className="mt-8 inline-flex items-center gap-2.5 text-[0.9375rem] text-foreground/75 hover:text-foreground"
          >
            <QrCode className="h-4 w-4" aria-hidden="true" />
            <span className="link pb-0.5">Show the sign-up QR code</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
