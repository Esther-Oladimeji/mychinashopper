import { hero, trustPoints, whatsappLink } from "@/content/site";
import { Button, Container } from "./ui";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24">
      {/* Soft brand wash behind the headline. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_50%_-10%,rgba(198,40,40,0.09),transparent_70%)]"
      />

      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow inline-flex items-center gap-2 rounded-full bg-brand-soft px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            {hero.eyebrow}
          </p>

          <h1 className="mt-7 font-display text-5xl sm:text-7xl text-ink text-balance">
            {hero.title}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-ink-muted text-pretty">
            {hero.body}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button href={whatsappLink()} external className="w-full sm:w-auto">
              {hero.primaryCta}
            </Button>
            <Button href="#consultation" variant="outline" className="w-full sm:w-auto">
              {hero.secondaryCta}
            </Button>
          </div>
        </div>

        {/* Proof strip */}
        <dl className="mt-20 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-rule pt-10 sm:mt-24 lg:grid-cols-4">
          {trustPoints.map((point) => (
            <div key={point.label}>
              <dt className="font-display text-2xl sm:text-3xl text-ink">
                {point.value}
              </dt>
              <dd className="mt-1.5 text-sm text-ink-faint">{point.label}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
