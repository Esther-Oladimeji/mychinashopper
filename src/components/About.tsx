import { about } from "@/content/site";
import Reveal from "./Reveal";
import { Frame, Section } from "./ui";

export default function About() {
  return (
    <Section id="about" className="bg-paper-warm">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <Reveal className="lg:col-span-6">
          <p className="eyebrow mb-4">About us</p>
          <h2 className="font-display text-4xl sm:text-5xl text-ink text-balance">
            {about.heading}
          </h2>
          <div className="mt-6 space-y-5">
            {about.body.map((paragraph, i) => (
              <p key={i} className="text-lg leading-relaxed text-ink-muted text-pretty">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-6">
          <Frame
            src={about.image}
            alt="MyChinaShopper on the ground in China"
            caption={about.imageCaption}
            ratio="aspect-[5/4]"
          />
        </Reveal>
      </div>
    </Section>
  );
}
