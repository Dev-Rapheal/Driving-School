
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CarFront,
  CheckCircle2,
  GraduationCap,
  MessageCircle,
} from "lucide-react";
import InnerPageHero from "@/components/ui/inner-page-hero";
import { SITE_CONFIG } from "@/lib/constants";
import ProgrammeFAQ from "@/components/sections/programme-faq";


import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Driving Training Programmes",
  description:
    "Discover driving training programme options at PAL-DUNAMIS Driving School in Abuja, Nigeria.",
  path: "/programmes",
});

const programmes = [
  {
    icon: GraduationCap,
    title: "Beginner Programme",
    level: "For new learners",
    description:
      "An introduction to driving for individuals who are starting from the basics.",
    topics: [
      "Introduction to driving",
      "Understanding vehicle controls",
      "Basic road safety knowledge",
      "Introduction to road signs",
    ],
  },
  {
    icon: CarFront,
    title: "Practical Training Programme",
    level: "For practical skill development",
    description:
      "A learning option focused on developing practical driving knowledge and experience.",
    topics: [
      "Vehicle handling",
      "Basic manoeuvring",
      "Road awareness",
      "Responsible driving practices",
    ],
  },
  {
    icon: BookOpen,
    title: "Refresher Programme",
    level: "For existing drivers",
    description:
      "An opportunity to revisit driving fundamentals and strengthen existing knowledge.",
    topics: [
      "Review of driving principles",
      "Road signs and traffic rules",
      "Hazard awareness",
      "Responsible road use",
    ],
  },
];

const whatsappLink = `https://wa.me/${
  SITE_CONFIG.contact.whatsapp
}?text=${encodeURIComponent(
  "Hello PAL-DUNAMIS Driving School. I would like to enquire about your training programmes, duration, fees and registration."
)}`;

export default function ProgrammesPage() {
  return (
    <>
      <InnerPageHero
        currentPage="Programmes"
        title="Explore our training programmes"
        description="Find out about the different learning pathways you can enquire about at PAL-DUNAMIS Driving School."
      />

      <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
              Training options
            </p>

            <h2 className="mt-4 text-3xl font-bold text-brand-charcoal sm:text-4xl">
              A learning pathway for different experience levels
            </h2>

            <p className="mt-5 leading-8 text-brand-gray">
              Explore these proposed programme categories and contact us to
              confirm availability, duration, fees and enrolment details.
            </p>
          </div>

          <div className="mt-14 grid gap-7 lg:grid-cols-3">
            {programmes.map((programme, index) => (
              <article
                key={programme.title}
                className="flex flex-col rounded-xl border border-black/10 p-7 sm:p-8"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
                  <programme.icon size={28} />
                </div>

                <p className="mt-7 text-xs font-bold uppercase tracking-wider text-brand-red">
                  {programme.level}
                </p>

                <h3 className="mt-3 text-xl font-bold text-brand-charcoal">
                  {programme.title}
                </h3>

                <p className="mt-4 leading-7 text-brand-gray">
                  {programme.description}
                </p>

                <div className="my-7 border-t border-black/10" />

                <p className="text-sm font-bold text-brand-charcoal">
                  Learning areas
                </p>

                <ul className="mt-5 flex-1 space-y-4">
                  {programme.topics.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-3 text-sm text-brand-gray"
                    >
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-brand-red"
                      />
                      {topic}
                    </li>
                  ))}
                </ul>


                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-9 inline-flex items-center justify-center gap-2 rounded-md bg-brand-charcoal px-5 py-4 text-sm font-semibold text-white transition hover:bg-brand-red"
                >
                  <MessageCircle size={17} />
                  Enquire <span className="hidden md:inline">about programme {index + 1}</span> 
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
            
      <section className="bg-brand-light-gray px-5 py-20 sm:px-8 lg:px-12">
        <ProgrammeFAQ />
      </section>
      <section className="bg-brand-light-gray px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-brand-charcoal sm:text-4xl">
            Need help choosing a programme?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-brand-gray">
            Contact us to discuss your experience level and ask about
            available programmes, registration requirements, lesson
            schedules and fees.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-md bg-brand-red px-7 py-4 font-semibold text-white transition hover:bg-brand-red-dark"
          >
            Contact the school
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
