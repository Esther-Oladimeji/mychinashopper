import { faqs } from "@/content/site";
import Reveal from "./Reveal";
import { Section, SectionHeading } from "./ui";

/**
 * Uses native <details> so it works without JavaScript and stays accessible
 * for free. The JSON-LD makes these eligible for Google's FAQ rich results.
 */
export default function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <Section id="faq" className="bg-paper-warm">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions we get a lot"
            body="Still unsure? Message us on WhatsApp — we'd rather answer than have you guess."
          />
        </div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-rule border-y border-rule">
            {faqs.map((faq, i) => (
              <Reveal key={faq.q} delay={Math.min(i, 4) * 60}>
                <details className="group py-5">
                  <summary className="flex items-start justify-between gap-6 text-left">
                    <h3 className="text-lg font-medium text-ink transition-colors group-hover:text-brand">
                      {faq.q}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="faq-plus relative mt-1.5 grid h-5 w-5 shrink-0 place-items-center text-brand transition-transform duration-300"
                    >
                      <span className="absolute h-px w-3.5 bg-current" />
                      <span className="absolute h-3.5 w-px bg-current" />
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl leading-relaxed text-ink-muted text-pretty">
                    {faq.a}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
