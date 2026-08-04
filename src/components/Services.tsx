import { industries, services } from "@/content/site";
import { serviceIcons } from "./Icons";
import Reveal from "./Reveal";
import { Section, SectionHeading } from "./ui";

export default function Services() {
  return (
    <Section id="services">
      <SectionHeading
        eyebrow="What we do"
        title="How we help"
        body="Seven ways we take the guesswork out of buying from China — use one, or all of them."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => {
          const Icon = serviceIcons[service.icon];
          return (
            <Reveal key={service.title} delay={(i % 3) * 90} className="h-full">
              <article className="group h-full rounded-2xl border border-rule bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_12px_40px_-12px_rgba(43,43,43,0.15)]">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                  {Icon && <Icon className="h-5.5 w-5.5" />}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-ink">
                  {service.title}
                </h3>
                <p className="mt-2.5 leading-relaxed text-ink-muted">
                  {service.body}
                </p>
              </article>
            </Reveal>
          );
        })}

        {/* Industries fill the seventh grid slot rather than needing a section. */}
        {/* Spans the row's remaining columns so the grid ends flush. */}
        <Reveal delay={90} className="h-full lg:col-span-2">
          <div className="flex h-full flex-col rounded-2xl bg-ink p-7 text-white">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-white/50">
              Categories we source
            </p>
            <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {industries.map((industry) => (
                <li key={industry} className="flex items-center gap-2.5 text-[0.95rem]">
                  <span className="h-1 w-1 shrink-0 rounded-full bg-brand" />
                  {industry}
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-6 text-sm text-white/50">
              Not listed? Ask — we source outside these too.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
