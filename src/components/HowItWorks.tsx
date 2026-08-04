import { steps, whatsappLink } from "@/content/site";
import Reveal from "./Reveal";
import { Button, Section } from "./ui";

export default function HowItWorks() {
  return (
    <Section id="how-it-works" className="bg-ink text-white">
      <div className="max-w-2xl">
        <p className="eyebrow mb-4 text-brand">The process</p>
        <h2 className="font-display text-4xl sm:text-5xl text-white text-balance">
          What happens after you message us
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-white/60 text-pretty">
          No jargon and no surprises. If it&rsquo;s your first time importing,
          this is the whole journey.
        </p>
      </div>

      <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <Reveal
            key={step.title}
            as="li"
            delay={i * 100}
            className="flex h-full flex-col bg-ink p-7"
          >
            <span className="font-display text-5xl text-brand">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-5 text-lg font-semibold text-white">
              {step.title}
            </h3>
            <p className="mt-2.5 leading-relaxed text-white/60">{step.body}</p>
          </Reveal>
        ))}
      </ol>

      <div className="mt-12">
        <Button href={whatsappLink()} external>
          Start with a message
        </Button>
      </div>
    </Section>
  );
}
