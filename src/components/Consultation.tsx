import { consultationNote, consultations, whatsappLink } from "@/content/site";
import Reveal from "./Reveal";
import { Section, SectionHeading } from "./ui";

export default function Consultation() {
  return (
    <Section id="consultation">
      <SectionHeading
        eyebrow="Consultation"
        title="Talk to someone who's actually here"
        body="Book a call to plan an order, sanity-check a supplier, or work out whether a product is worth importing at all."
        align="center"
      />

      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {consultations.map((tier, i) => (
          <Reveal
            key={tier.name}
            as="article"
            delay={i * 90}
            className={`flex h-full flex-col rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 ${
              tier.featured
                ? "bg-ink text-white shadow-[0_20px_60px_-20px_rgba(43,43,43,0.5)]"
                : "border border-rule bg-white hover:shadow-[0_12px_40px_-12px_rgba(43,43,43,0.15)]"
            }`}
          >
            {tier.featured && (
              <span className="mb-5 inline-flex w-fit rounded-full bg-brand px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white">
                Most booked
              </span>
            )}

            <h3
              className={`text-lg font-semibold ${tier.featured ? "text-white" : "text-ink"}`}
            >
              {tier.name}
            </h3>

            <p
              className={`mt-4 font-display text-5xl ${tier.featured ? "text-white" : "text-ink"}`}
            >
              {tier.price ?? (
                <span className="text-3xl">Request pricing</span>
              )}
            </p>

            <p
              className={`mt-4 leading-relaxed ${tier.featured ? "text-white/60" : "text-ink-muted"}`}
            >
              {tier.body}
            </p>

            <ul className="mt-6 mb-8 space-y-3">
              {tier.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-[0.95rem]">
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                  >
                    <path d="m4 10.5 4 4 8-9" />
                  </svg>
                  <span className={tier.featured ? "text-white/80" : "text-ink-muted"}>
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <a
              href={whatsappLink(
                `Hi MyChinaShopper, I'd like to book the ${tier.name}.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-auto rounded-full px-6 py-3.5 text-center text-sm font-semibold transition-colors duration-300 ${
                tier.featured
                  ? "bg-brand text-white hover:bg-brand-dark"
                  : "border border-ink text-ink hover:bg-ink hover:text-white"
              }`}
            >
              Book on WhatsApp
            </a>
          </Reveal>
        ))}
      </div>

      {consultationNote && (
        <p className="mt-8 text-center text-sm text-ink-faint">
          {consultationNote}
        </p>
      )}
    </Section>
  );
}
