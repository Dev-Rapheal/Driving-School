
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import InnerPageHero from "@/components/ui/inner-page-hero";
import ContactForm from "@/components/sections/contact-form";
import { SITE_CONFIG } from "@/lib/constants";


import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Contact PAL-DUNAMIS Driving School in Abuja, Nigeria, to enquire about driving lessons, training programmes and registration.",
  path: "/contact",
});

// const mapQuery = encodeURIComponent("Abuja, Federal Capital Territory, Nigeria");
const mapQuery = encodeURIComponent("Suite 23/25C, Na'Allah Plaza (Opposite AA Rano Filling Station), Karshi, Abuja.");

export default function ContactPage() {
  const whatsappLink = `https://wa.me/${
    SITE_CONFIG.contact.whatsapp
  }?text=${encodeURIComponent(
    "Hello PAL-DUNAMIS Driving School. I would like to make an enquiry."
  )}`;

  return (
    <>
      <InnerPageHero
        currentPage="Contact"
        title="Let's hear from you"
        description="Have questions about driving lessons, training programmes or registration? Get in touch with PAL-DUNAMIS Driving School."
      />

      <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
              Contact information
            </p>

            <h2 className="mt-4 text-3xl font-bold text-brand-charcoal sm:text-4xl">
              Get in touch with us.
            </h2>

            <p className="mt-5 leading-8 text-brand-gray">
              We welcome enquiries from individuals interested in driving
              education and training. Reach out to us through any of the
              available contact channels.
            </p>

            <div className="mt-10 space-y-7">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
                  <MessageCircle size={23} />
                </span>

                <span>
                  <span className="block font-bold text-brand-charcoal">
                    WhatsApp
                  </span>
                  <span className="mt-1 block text-sm text-brand-gray">
                    Chat with us about your enquiry
                  </span>
                </span>
              </a>

              <a
                href={`tel:${SITE_CONFIG.contact.phone.replace(/\s/g, "")}`}
                className="flex items-start gap-4"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
                  <Phone size={23} />
                </span>

                <span>
                  <span className="block font-bold text-brand-charcoal">
                    Phone
                  </span>
                  <span className="mt-1 block text-sm text-brand-gray">
                    {SITE_CONFIG.contact.phone}
                  </span>
                </span>
              </a>

              {SITE_CONFIG.contact.email && (
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="flex items-start gap-4"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
                    <Mail size={23} />
                  </span>

                  <span>
                    <span className="block font-bold text-brand-charcoal">
                      Email
                    </span>
                    <span className="mt-1 block text-sm text-brand-gray">
                      {SITE_CONFIG.contact.email}
                    </span>
                  </span>
                </a>
              )}

              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
                  <MapPin size={23} />
                </span>

                <span>
                  <span className="block font-bold text-brand-charcoal">
                    Location
                  </span>
                  <span className="mt-1 block text-sm text-brand-gray">
                    {SITE_CONFIG.location.address}
                  </span>
                </span>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
                  <Clock size={23} />
                </span>

                <span>
                  <span className="block font-bold text-brand-charcoal">
                    Opening hours
                  </span>
                  <span className="mt-1 block text-sm text-brand-gray">
                    Please contact us to confirm our available hours.
                  </span>
                </span>
              </div>
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2 rounded-md bg-brand-red px-6 py-4 font-semibold text-white transition hover:bg-brand-red-dark"
            >
              Chat on WhatsApp
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="rounded-2xl border border-black/10 bg-white p-6 sm:p-9">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
              Send an enquiry
            </p>

            <h3 className="mt-3 text-2xl font-bold text-brand-charcoal">
              How can we help you?
            </h3>

            <p className="mt-3 text-sm leading-7 text-brand-gray">
              Complete the form below. Your enquiry will be prepared as a
              WhatsApp message for you to review and send.
            </p>

            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-light-gray px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
              Find us
            </p>

            <h2 className="mt-3 text-3xl font-bold text-brand-charcoal">
              Our location
            </h2>

            <p className="mt-3 text-brand-gray">
              PAL-DUNAMIS Driving School, Abuja, FCT, Nigeria.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
            <iframe
              title="Map showing Suite 23/25C, Na'Allah Plaza (Opposite AA Rano Filling Station), Karshi, Abuja."
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              width="100%"
              height="420"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
