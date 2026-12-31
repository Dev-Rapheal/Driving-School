
import Link from "next/link";
import { ArrowRight, Camera } from "lucide-react";
import InnerPageHero from "@/components/ui/inner-page-hero";
import Image from "next/image";


import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Gallery",
  description:
    "Explore the PAL-DUNAMIS Driving School gallery featuring driving education, vehicles, facilities and school activities in Abuja.",
  path: "/gallery",
});

const galleryItems = [
  {
    title: "Driving Training",
    description: "Practical driving and learner development.",
    image: "/images/training.jpg",
  },
  {
    title: "Our Vehicles",
    description: "Vehicles used for driving education.",
    image: "/images/vehicles.jpg",
  },
  {
    title: "Learning Environment",
    description: "The environment where driving knowledge is developed.",
    image: "/images/environment.jpg",
  },
  {
    title: "Driving Activities",
    description: "Highlights from the school's driving activities.",
    image: "/images/activities.jpg",
  },
  {
    title: "Training Sessions",
    description: "Moments from driving education sessions.",
    image: "/images/sessions.jpg",
  },
  {
    title: "School Moments",
    description: "Memorable moments from the PAL-DUNAMIS experience.",
    image: "/images/moments.jpg",
  },
];

export default function GalleryPage() {
  return (
    <>
      <InnerPageHero
        currentPage="Gallery"
        title="A closer look at PAL-DUNAMIS"
        description="Explore photographs of our driving school, vehicles, learning environment and activities."
      />

      <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-red/10 text-brand-red">
              <Camera size={32} />
            </div>

            <p className="mt-7 text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
              Our gallery
            </p>

            <h2 className="mt-4 text-3xl font-bold text-brand-charcoal sm:text-4xl">
              Moments from our driving school
            </h2>

            <p className="mt-5 leading-8 text-brand-gray">
              A visual collection of the people, vehicles, facilities and
              activities that make up the PAL-DUNAMIS experience.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item, index) => (
              <article
                key={item.title}
                className="group overflow-hidden rounded-xl border border-black/10 bg-white"
              >
                <div className="relative flex aspect-4/3 items-center justify-center overflow-hidden bg-brand-light-gray">
                  <Image
                    src={item.image}
                    alt={item.title}
                    height={100}
                    width={100}
                    className="text-brand-red/40 w-full h-full transition duration-300 group-hover:scale-110"
                  />

                  <span className="absolute bottom-4 left-4 rounded-md bg-brand-charcoal/80 px-3 py-1 text-xs font-medium text-white">
                    Photo {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold text-brand-charcoal">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-brand-gray">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-10 text-center text-sm leading-7 text-brand-gray">
            Official school photographs will be added to this gallery before
            the website goes live.
          </p>
        </div>
      </section>

      <section className="bg-brand-light-gray px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="text-3xl font-bold text-brand-charcoal sm:text-4xl">
            Want to learn more about our school?
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-brand-gray">
            Contact us to ask about driving lessons and available training
            options.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-brand-red px-7 py-4 font-semibold text-white transition hover:bg-brand-red-dark"
          >
            Contact us
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
