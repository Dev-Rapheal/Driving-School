
import Link from "next/link";
import {
  ArrowRight,
  CarFront,
  GraduationCap,
  RefreshCw,
  ShieldCheck,
  Signpost,
} from "lucide-react";
import InnerPageHero from "@/components/ui/inner-page-hero";


import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Driving Services",
  description:
    "Explore driving education, beginner driving lessons, practical training and refresher lesson enquiries at PAL-DUNAMIS Driving School in Abuja.",
  path: "/services",
});

const services = [
  {
    icon: GraduationCap,
    title: "Beginner Driving Lessons",
    description:
      "For individuals who are new to driving and want to understand the fundamentals of operating a vehicle.",
    points: [
      "Introduction to vehicle controls",
      "Basic driving principles",
      "Understanding road signs and markings",
    ],
  },
  {
    icon: CarFront,
    title: "Practical Driving Training",
    description:
      "Practical learning opportunities to help learners develop their understanding of vehicle operation and road use.",
    points: [
      "Vehicle handling fundamentals",
      "Driving awareness",
      "Practical driving development",
    ],
  },
  {
    icon: RefreshCw,
    title: "Refresher Driving Lessons",
    description:
      "For individuals who have some driving experience but would like to revisit important skills and improve their confidence.",
    points: [
      "Review of driving fundamentals",
      "Road awareness",
      "Revisiting essential driving practices",
    ],
  },
  {
    icon: Signpost,
    title: "Road Signs and Safety Education",
    description:
      "An introduction to road signs, traffic rules and the responsibilities associated with using public roads.",
    points: [
      "Understanding road signs",
      "Traffic rules and regulations",
      "Responsible road use",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <InnerPageHero
        currentPage="Our Services"
        title="Explore our driving services"
        description="Discover the driving education and training options you can enquire about at PAL-DUNAMIS Driving School."
      />

      <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
              Our services
            </p>

            <h2 className="mt-4 text-3xl font-bold text-brand-charcoal sm:text-4xl">
              Find the learning support that suits your driving journey.
            </h2>

            <p className="mt-5 leading-8 text-brand-gray">
              Whether you are exploring driving for the first time or
              revisiting your existing skills, you can contact us to discuss
              the training options available.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {services.map((service, index) => (
              <article
                key={service.title}
                className="rounded-xl border border-black/10 p-7 transition hover:-translate-y-1 hover:shadow-lg sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
                    <service.icon size={28} />
                  </div>

                  <span className="text-sm font-bold text-black/25">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-brand-charcoal">
                  {service.title}
                </h3>

                <p className="mt-3 leading-7 text-brand-gray">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm text-brand-gray"
                    >
                      <ShieldCheck
                        size={17}
                        className="mt-0.5 shrink-0 text-brand-red"
                      />
                      {point}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-red"
                >
                  Enquire about this service
                  <ArrowRight size={17} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-light-gray px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="text-3xl font-bold text-brand-charcoal sm:text-4xl">
            Have questions about our services?
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-brand-gray">
            Speak with us to find out which training options are currently
            available and how to get started.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-md bg-brand-red px-7 py-4 font-semibold text-white transition hover:bg-brand-red-dark"
          >
            Make an enquiry
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
