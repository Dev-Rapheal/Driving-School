
import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";

type InnerPageHeroProps = {
  title: string;
  description: string;
  currentPage: string;
};

export default function InnerPageHero({
  title,
  description,
  currentPage,
}: InnerPageHeroProps) {
  return (
    <section className="bg-brand-charcoal px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 flex items-center gap-2 text-sm text-white/50">
          <Link href="/" className="transition hover:text-white">
            <Home size={15} />
          </Link>
          <span>/</span>
          <span className="text-brand-red">{currentPage}</span>
        </div>

        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
            {description}
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-md bg-brand-red px-6 py-4 font-semibold text-white transition hover:bg-brand-red-dark"
          >
            Get in touch
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
