import { useId, useState } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { mapsEmbed, mapsLink, site, whatsappLink } from "@/content/site";

const interests = ["General training", "Personal training", "Just looking around"] as const;

function EnquiryForm() {
  const id = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState<string>(interests[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const digits = phone.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
    const nextErrors: typeof errors = {};
    if (name.trim().length < 2) nextErrors.name = "Please enter your name.";
    if (!/^[6-9]\d{9}$/.test(digits)) nextErrors.phone = "Please enter a 10-digit mobile number.";
    setErrors(nextErrors);

    if (nextErrors.name) {
      document.getElementById(`${id}-name`)?.focus();
      return;
    }
    if (nextErrors.phone) {
      document.getElementById(`${id}-phone`)?.focus();
      return;
    }

    const lines = [
      "Hi, I would like to enquire about The Strength Club.",
      `Name: ${name.trim()}`,
      `Phone: ${digits}`,
      `Interested in: ${interest}`,
    ];
    if (message.trim()) lines.push(`Message: ${message.trim()}`);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor={`${id}-name`} className="mb-2 block text-sm font-medium">
          Name
        </label>
        <input
          id={`${id}-name`}
          name="name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? `${id}-name-error` : undefined}
          className="field"
        />
        {errors.name && (
          <p id={`${id}-name-error`} role="alert" className="mt-2 text-sm text-destructive">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={`${id}-phone`} className="mb-2 block text-sm font-medium">
          Mobile number
        </label>
        <input
          id={`${id}-phone`}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? `${id}-phone-error` : undefined}
          className="field"
        />
        {errors.phone && (
          <p id={`${id}-phone-error`} role="alert" className="mt-2 text-sm text-destructive">
            {errors.phone}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={`${id}-interest`} className="mb-2 block text-sm font-medium">
          Interested in
        </label>
        <select
          id={`${id}-interest`}
          name="interest"
          value={interest}
          onChange={(event) => setInterest(event.target.value)}
          className="field appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-11"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23b3ada3' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
          }}
        >
          {interests.map((option) => (
            <option key={option} value={option} className="bg-background text-foreground">
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={`${id}-message`} className="mb-2 block text-sm font-medium">
          Message <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={3}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className="field resize-y"
        />
      </div>

      <button type="submit" className="btn btn-primary w-full">
        Send on WhatsApp
        <ArrowUpRight className="btn-arrow" aria-hidden="true" />
      </button>
      <p className="text-sm text-muted-foreground">
        This opens WhatsApp with your message ready to send to the front desk. Prefer a form?{" "}
        <a href={site.enquiryUrl} className="link pb-0.5 text-foreground">
          Use the enquiry form
        </a>
        .
      </p>
    </form>
  );
}

export function Visit() {
  return (
    <section id="visit" className="section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Visit</p>
          <h2 className="heading-xl mt-6">Find us in Sakinaka</h2>
        </Reveal>

        <div className="mt-12 grid gap-14 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <div className="grid gap-10 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground [font-family:inherit]">
                  Address
                </h3>
                <address className="mt-3 text-lg not-italic leading-relaxed">
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                  <br />
                  {site.address.line3}
                </address>
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-4 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-primary"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span className="link pb-0.5">Get directions</span>
                  <span className="sr-only">(opens Google Maps)</span>
                </a>
              </div>

              <div>
                <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground [font-family:inherit]">
                  Opening hours
                </h3>
                <dl className="mt-3 space-y-2 text-lg">
                  {site.hours.map((row) => (
                    <div key={row.days}>
                      <dt className="text-[0.9375rem] text-muted-foreground">{row.days}</dt>
                      <dd>{row.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="sm:col-span-2">
                <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground [font-family:inherit]">
                  Contact
                </h3>
                <ul className="mt-3 flex flex-col gap-3 text-lg sm:flex-row sm:gap-10">
                  <li>
                    <a href={`tel:${site.phone.tel}`} className="inline-flex items-center gap-3">
                      <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                      <span className="link pb-0.5">+91 {site.phone.display}</span>
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${site.email}`} className="inline-flex items-center gap-3 break-all">
                      <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span className="link pb-0.5">{site.email}</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-10 overflow-hidden border border-border bg-secondary">
              <iframe
                title={`Map showing ${site.name} at ${site.address.short}`}
                src={mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="map-frame block h-[320px] w-full md:h-[400px]"
              />
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={120}>
            <div className="border border-border bg-card p-6 md:p-9">
              <h3 className="font-display text-3xl font-semibold uppercase leading-none">Send an enquiry</h3>
              <p className="mt-3 text-muted-foreground">Tell us what you are looking for and we will get back to you.</p>
              <div className="mt-7">
                <EnquiryForm />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
