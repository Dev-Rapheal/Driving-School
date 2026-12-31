
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CarFront,
  Car,
  CheckCircle2,
  GraduationCap,
  MapPin,
  MessageCircle,
  RefreshCw,
  Route,
  ShieldCheck,
  UsersRound,
} from "lucide-react";

import { SITE_CONFIG } from "@/lib/constants";

const whatsappMessage =
  "Hello PAL-DUNAMIS Driving School. I would like to make an enquiry about your driving lessons.";

const whatsappLink = `https://wa.me/${
  SITE_CONFIG.contact.whatsapp
}?text=${encodeURIComponent(whatsappMessage)}`;

const services = [
  {
    icon: GraduationCap,
    number: "01",
    title: "Beginner Driving Lessons",
    description:
      "An introduction to driving fundamentals for learners who are starting their driving journey.",
  },
  {
    icon: CarFront,
    number: "02",
    title: "Practical Driving Training",
    description:
      "Practical learning sessions focused on developing driving skills and road awareness.",
  },
  {
    icon: RefreshCw,
    number: "03",
    title: "Refresher Lessons",
    description:
      "An opportunity for existing drivers to revisit essential driving skills and build confidence.",
  },
];

const reasons = [
  {
    icon: ShieldCheck,
    title: "Safety-conscious learning",
    description:
      "An emphasis on understanding road safety and responsible driving habits.",
  },
  {
    icon: UsersRound,
    title: "Learner-focused approach",
    description:
      "A learning experience designed to support people at different stages of their driving journey.",
  },
  {
    icon: Route,
    title: "Practical learning",
    description:
      "A focus on understanding driving principles through practical learning experiences.",
  },
  {
    icon: MapPin,
    title: "Based in Abuja",
    description:
      "A driving school serving individuals looking for driving education in Abuja, Nigeria.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-brand-charcoal text-white">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -right-40 -top-40 h-137.5 w-137.5 rounded-full bg-brand-red/20 blur-3xl" />
          <div className="absolute -bottom-52 -left-32 h-112.5 w-112.5 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(23,23,23,1)_0%,rgba(23,23,23,0.97)_55%,rgba(167,25,32,0.45)_100%)]" />
        </div>

        <div className="mx-auto grid min-h-162.5 max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-24">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80">
              <span className="h-2 w-2 rounded-full bg-brand-red" />
              Driving education in Abuja, Nigeria
            </div>

            <h1 className="text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              Learn to Drive.
              <span className="mt-2 block text-brand-red">
                Drive with Confidence.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/70 sm:text-lg">
              Take the next step towards becoming a more confident and
              responsible driver.
              At PAL-DUNAMIS Driving School, we combine practical driving lessons, road safety education, and experienced instruction to help you become a confident and responsible driver.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-md bg-brand-red px-7 py-4 font-semibold text-white transition hover:bg-brand-red-dark"
              >
                Enquire on WhatsApp
                <ArrowUpRight size={19} />
              </a>

              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-3 rounded-md border border-white/25 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-brand-charcoal"
              >
                Explore Our Services
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-3 text-sm text-white/60">
              <MapPin size={17} className="text-brand-red" />
              Abuja, Federal Capital Territory, Nigeria
            </div>
          </div>

          {/* Decorative vehicle illustration */}
          <div className="relative mx-auto flex w-full max-w-lg items-center justify-center">
            <div className="absolute h-72 w-72 rounded-full border border-white/10 sm:h-96 sm:w-96" />
            <div className="absolute h-60 w-60 rounded-full border border-white/10 sm:h-80 sm:w-80" />

            <div className="relative flex aspect-square w-full items-center justify-center">
              <div className="absolute bottom-[22%] h-24 w-[90%] rounded-full bg-brand-red/20 blur-3xl" />

              <div className="relative w-full rounded-3xl border border-white/10 bg-white/6 p-8 shadow-2xl backdrop-blur-sm sm:p-12">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
                    PAL-DUNAMIS
                  </span>
                  <Car size={24} className="text-brand-red" />
                </div>

                <div className="flex h-48 items-center justify-center sm:h-56">
                  <CarFront
                    size={200}
                    strokeWidth={0.9}
                    className="max-w-full text-white drop-shadow-[0_15px_20px_rgba(200,32,38,0.3)]"
                  />
                </div>

                <div className="mt-5 border-t border-white/10 pt-5">
                  <p className="text-lg font-semibold">
                    Your journey starts here.
                  </p>
                  <p className="mt-1 text-sm text-white/50">
                    Learn. Practise. Progress.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
              Welcome to PAL-DUNAMIS
            </p>

            <h2 className="mt-5 max-w-xl text-3xl font-bold leading-tight text-brand-charcoal sm:text-4xl">
              Building better drivers through proper driving education.
            </h2>

            <p className="mt-6 leading-8 text-brand-gray">
              Learning to drive is about more than operating a vehicle. It
              involves understanding road signs, developing good judgement,
              practising responsible driving habits and becoming more aware
              of other road users.
            </p>

            <p className="mt-4 leading-8 text-brand-gray">
              PAL-DUNAMIS Driving School is here to help learners take that
              journey through driving education and practical training.
            </p>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-red transition hover:gap-4"
            >
              Learn more about us
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-brand-light-gray p-8 sm:p-12">
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-brand-red/10" />

            <div className="relative">
              <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-xl bg-brand-red text-white">
                <CarFront size={34} />
              </div>

              <h3 className="text-2xl font-bold text-brand-charcoal">
                Driving is a skill. Safety is a responsibility.
              </h3>

              <p className="mt-4 leading-8 text-brand-gray">
                Every learning journey should encourage patience,
                awareness, responsibility and respect for the road.
              </p>

              <div className="mt-8 flex items-center gap-3 border-t border-black/10 pt-6">
                <CheckCircle2 className="shrink-0 text-brand-red" size={21} />
                <span className="text-sm font-medium text-brand-charcoal">
                  Learn with purpose. Drive responsibly.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="bg-brand-light-gray px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
              What we offer
            </p>

            <h2 className="mt-4 text-3xl font-bold text-brand-charcoal sm:text-4xl">
              Driving services designed around learning
            </h2>

            <p className="mt-5 leading-8 text-brand-gray">
              Explore the types of driving education and training that
              prospective learners may enquire about.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="group rounded-xl border border-black/5 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red transition group-hover:bg-brand-red group-hover:text-white">
                    <service.icon size={27} />
                  </div>

                  <span className="text-sm font-bold text-black/20">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-brand-charcoal">
                  {service.title}
                </h3>

                <p className="mt-4 leading-7 text-brand-gray">
                  {service.description}
                </p>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-brand-red"
                >
                  Make an enquiry
                  <ArrowUpRight size={17} />
                </a>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-md bg-brand-charcoal px-7 py-4 font-semibold text-white transition hover:bg-brand-red"
            >
              View all services
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
              The PAL-DUNAMIS approach
            </p>

            <h2 className="mt-4 text-3xl font-bold text-brand-charcoal sm:text-4xl">
              More than learning how to operate a vehicle.
            </h2>

            <p className="mt-5 leading-8 text-brand-gray">
              Good driving education should help learners understand the
              responsibility that comes with being on the road.
            </p>
          </div>

          <div className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {reasons.map((reason) => (
              <div key={reason.title} className="flex gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
                  <reason.icon size={26} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-brand-charcoal">
                    {reason.title}
                  </h3>
                  <p className="mt-2 leading-7 text-brand-gray">
                    {reason.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINING PROGRAMMES */}
      <section className="bg-brand-charcoal px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
              Start your journey
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Ready to take the first step towards driving?
            </h2>

            <p className="mt-5 max-w-xl leading-8 text-white/65">
              Contact PAL-DUNAMIS Driving School to ask about available
              training options, lesson arrangements and registration.
            </p>
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-3 rounded-md bg-brand-red px-8 py-4 font-semibold text-white transition hover:bg-brand-red-dark"
          >
            <MessageCircle size={20} />
            Contact us on WhatsApp
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </>
  );
}
