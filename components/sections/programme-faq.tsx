



import { ChevronDown } from "lucide-react";

const FAQ_ITEMS = [
  {
    question: "Will you help me process my driver's licence?",
    answer:
      "Yes. PAL-DUNAMIS Driving School can assist with driver's licence processing upon your approval. Processing can commence after your training participation certificate has been presented.",
  },
  {
    question:
      "Will I be taught how to drive both manual and automatic cars?",
    answer:
      "Yes. Our driving lessons cover both manual and automatic vehicles, helping you develop the practical skills and confidence needed to drive.",
  },
  {
    question: "How long is the validity of the training certificate?",
    answer:
      "The training certificate is valid for a period of six months.",
  },
];

export default function ProgrammeFAQ() {
  return (
    <section
      className="section-padding bg-(--color-light-grey)"
      aria-labelledby="programme-faq-heading"
    >
      <div className="container-custom mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-[0.2em] text-(--color-primary)">
            Got Questions?
          </span>

          <h2
            id="programme-faq-heading"
            className="text-3xl font-bold text-(--color-charcoal) md:text-4xl"
          >
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-(--color-grey)">
            Find answers to some common questions about our driving
            training programmes and services.
          </p>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, index) => (
            <details
              key={item.question}
              className="group rounded-xl border border-black/10 bg-white shadow-sm transition-shadow duration-200 open:shadow-md"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 p-5 font-semibold text-(--color-charcoal) marker:hidden md:p-6 [&::-webkit-details-marker]:hidden">
                <span className="flex items-start gap-3">
                  <span className="text-sm font-bold text-(--color-primary)">
                    {String(index + 1).padStart(2, "0")}.
                  </span>
                  <span>{item.question}</span>
                </span>

                <ChevronDown
                  size={20}
                  aria-hidden="true"
                  className="shrink-0 text-(--color-primary) transition-transform duration-200 group-open:rotate-180"
                />
              </summary>

              <div className="border-t border-black/5 px-5 pb-5 pt-4 md:px-6 md:pb-6">
                <p className="pl-8 text-sm leading-7 text-(--color-grey) md:text-base">
                  {item.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
