
import Link from "next/link";
import {
  ArrowRight,
  CarFront,
  ShieldCheck,
  Target,
  UsersRound,
} from "lucide-react";
import InnerPageHero from "@/components/ui/inner-page-hero";


import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About Us",
  description:
    "Learn about PAL-DUNAMIS Driving School, our approach to driving education and our commitment to responsible driving in Abuja, Nigeria.",
  path: "/about",
});

const values = [
  {
    icon: ShieldCheck,
    title: "Safety",
    description:
      "Promoting awareness of road safety and responsible driving practices.",
  },
  {
    icon: UsersRound,
    title: "Learner Support",
    description:
      "Recognising that learners have different levels of experience and learning needs.",
  },
  {
    icon: Target,
    title: "Purposeful Learning",
    description:
      "Encouraging a practical understanding of driving skills and road responsibility.",
  },
];

export default function AboutPage() {
  return (
    <>
      <InnerPageHero
        currentPage="About Us"
        title="Getting to know PAL-DUNAMIS"
        description="Learn more about PAL-DUNAMIS Driving School and our commitment to driving education in Abuja, Nigeria."
      />

      <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
              Who we are
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-brand-charcoal sm:text-4xl">
              Helping learners take their first steps towards responsible driving.
            </h2>

            <p className="mt-6 leading-8 text-brand-gray">
              PAL-DUNAMIS Driving School is a driving education business
              based in Abuja, Nigeria. We provide a point of contact for
              individuals interested in learning about driving and
              developing their driving skills.
            </p>

            <p className="mt-4 leading-8 text-brand-gray">
              We believe that becoming a responsible driver involves
              understanding road signs, recognising potential hazards,
              developing sound judgement and respecting other road users.
            </p>

            <p className="mt-4 leading-8 text-brand-gray">
              Our aim is to make information about driving education,
              available training options and enrolment enquiries accessible
              to prospective learners.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-brand-light-gray p-8 sm:p-12">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-red/10" />

            <div className="relative">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-brand-red text-white">
                <CarFront size={34} />
              </div>

              <h3 className="mt-8 text-2xl font-bold text-brand-charcoal">
                Our commitment to driving education
              </h3>

              <p className="mt-5 leading-8 text-brand-gray">
                Driving is a responsibility that extends beyond the driver.
                Good driving education should encourage awareness, patience
                and consideration for everyone who shares the road.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-light-gray px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
              What guides us
            </p>

            <h2 className="mt-4 text-3xl font-bold text-brand-charcoal sm:text-4xl">
              The principles behind our approach
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.title}
                className="rounded-xl bg-white p-8"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
                  <value.icon size={27} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-brand-charcoal">
                  {value.title}
                </h3>

                <p className="mt-3 leading-7 text-brand-gray">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl rounded-2xl bg-brand-charcoal px-7 py-12 text-center text-white sm:px-12">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Interested in learning with us?
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-white/65">
            Contact PAL-DUNAMIS to ask about driving lessons and available
            training options.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-md bg-brand-red px-7 py-4 font-semibold transition hover:bg-brand-red-dark"
          >
            Contact us
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
