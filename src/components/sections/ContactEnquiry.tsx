"use client";

import { FormEvent } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CONTACT_CONTENT } from "@/data/siteContent";
import { SECTION_IDS } from "@/lib/constants";
import { createWhatsAppHref } from "@/lib/whatsapp";
import { trackWebsiteAction } from "@/lib/analytics";

export function ContactEnquiry() {
  const generalWhatsAppHref = createWhatsAppHref("Hello Spoorthy Developers, I would like information about your developments.");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const subject = "Plot Enquiry - Spoorthy Developers";
    const body = [
      `Name: ${values.get("name") ?? ""}`,
      `Phone: ${values.get("phone") ?? ""}`,
      `Email: ${values.get("email") ?? ""}`,
      "",
      "Enquiry:",
      `${values.get("message") ?? ""}`,
    ].join("\n");
    const mailto = new URL(`mailto:${CONTACT_CONTENT.email}`);
    mailto.searchParams.set("subject", subject);
    mailto.searchParams.set("body", body);
    window.location.href = mailto.toString();
  };

  return (
    <section
      id={SECTION_IDS.contact}
      className="scroll-mt-24 bg-navy-950 py-16 text-ivory-50 sm:py-20 lg:py-20"
    >
      <div className="container-editorial">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5" data-reveal="left">
            <SectionHeading
              eyebrow={CONTACT_CONTENT.eyebrow}
              title={CONTACT_CONTENT.heading}
              intro={CONTACT_CONTENT.intro}
              theme="dark"
            />

            <div data-reveal="up" data-reveal-delay="1" className="luxury-card luxury-card-dark mt-8 space-y-6 rounded-2xl border border-gold-400/20 bg-navy-900/70 p-6 sm:p-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">
                  Office Address
                </p>
                <address className="mt-2 text-sm not-italic leading-relaxed text-ivory-100 sm:text-base">
                  {CONTACT_CONTENT.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">
                  Email
                </p>
                <a
                  href={`mailto:${CONTACT_CONTENT.email}`}
                  className="gold-link mt-1.5 inline-block text-sm text-ivory-50 underline decoration-gold-400/50 underline-offset-4 transition hover:text-gold-300 sm:text-base"
                >
                  {CONTACT_CONTENT.email}
                </a>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">
                  Phone
                </p>
                <div className="mt-2 flex flex-col gap-1.5">
                  {CONTACT_CONTENT.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:+91${phone}`}
                      onClick={() => trackWebsiteAction({ event: "phone_click" })}
                      className="gold-link inline-flex w-fit items-center gap-2 text-sm font-medium text-ivory-50 transition hover:text-gold-300 sm:text-base"
                    >
                      <span>+91 {phone}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {generalWhatsAppHref ? (
              <a
                className="project-action project-action--whatsapp mt-5"
                href={generalWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackWebsiteAction({ event: "whatsapp_click" });
                  trackWebsiteAction({ event: "general_enquiry_click" });
                }}
              >
                Enquire on WhatsApp
              </a>
            ) : null}
          </div>

          <div className="lg:col-span-7" data-reveal="right">
            <form
              onSubmit={handleSubmit}
              className="contact-form luxury-card luxury-card-dark rounded-2xl border border-gold-400/25 bg-navy-900/80 p-6 shadow-2xl sm:p-8"
            >
              <h3 className="font-display text-2xl font-semibold text-ivory-50">
                Send an Enquiry
              </h3>
              <p className="mt-2 text-sm text-ivory-200/75">
                Your email app will open with your details prepared. Review and send the message to reach our Tumakuru office.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div data-reveal="up" data-reveal-delay="1">
                  <label htmlFor="enquiry-name" className="block text-xs font-semibold uppercase tracking-wider text-ivory-200/85">
                    Full Name
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="mt-2 w-full rounded-xl border border-navy-700 bg-navy-950/80 px-4 py-3 text-sm text-ivory-50 placeholder:text-ivory-200/40 focus:border-gold-400 focus:outline-none"
                  />
                </div>

                <div data-reveal="up" data-reveal-delay="2">
                  <label htmlFor="enquiry-phone" className="block text-xs font-semibold uppercase tracking-wider text-ivory-200/85">
                    Phone Number
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="Your phone number"
                    className="mt-2 w-full rounded-xl border border-navy-700 bg-navy-950/80 px-4 py-3 text-sm text-ivory-50 placeholder:text-ivory-200/40 focus:border-gold-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5" data-reveal="up" data-reveal-delay="3">
                <label htmlFor="enquiry-email" className="block text-xs font-semibold uppercase tracking-wider text-ivory-200/85">
                  Email Address
                </label>
                <input
                  id="enquiry-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-xl border border-navy-700 bg-navy-950/80 px-4 py-3 text-sm text-ivory-50 placeholder:text-ivory-200/40 focus:border-gold-400 focus:outline-none"
                />
              </div>

              <div className="mt-5" data-reveal="up" data-reveal-delay="4">
                <label htmlFor="enquiry-message" className="block text-xs font-semibold uppercase tracking-wider text-ivory-200/85">
                  Enquiry Message
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell us about your residential plot requirements..."
                  className="mt-2 w-full rounded-xl border border-navy-700 bg-navy-950/80 px-4 py-3 text-sm text-ivory-50 placeholder:text-ivory-200/40 focus:border-gold-400 focus:outline-none"
                />
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="luxury-action inline-flex items-center justify-center rounded-full bg-gold-400 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-navy-950 transition hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300"
                >
                  Open Email App
                </button>
                <a
                  href={`mailto:${CONTACT_CONTENT.email}?subject=Plot%20Enquiry%20-%20Spoorthy%20Developers`}
                  className="gold-link text-xs font-medium text-gold-300 underline underline-offset-4 hover:text-gold-400"
                >
                  Or compose email directly
                </a>
              </div>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
