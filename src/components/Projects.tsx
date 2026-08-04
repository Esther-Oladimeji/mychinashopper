import { projects } from "@/content/site";
import Reveal from "./Reveal";
import { Frame, Section, SectionHeading } from "./ui";

export default function Projects() {
  // Safe to empty the list in site.ts — the section simply disappears.
  if (projects.length === 0) return null;

  return (
    <Section id="projects" className="bg-paper-warm">
      <SectionHeading
        eyebrow="Recent work"
        title="Some of what we've sourced"
        body="A sample of recent orders, and the cities they came from."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal
            key={`${project.title}-${project.city}`}
            as="article"
            delay={(i % 3) * 90}
            className="group overflow-hidden rounded-2xl border border-rule bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_-12px_rgba(43,43,43,0.15)]"
          >
            <Frame
              src={project.image}
              alt={`${project.title} sourced from ${project.city}`}
              placeholderLabel={project.title}
              ratio="aspect-[4/3]"
              className="[&>div]:rounded-none [&>div]:ring-0"
            />
            <div className="p-6">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-brand">
                {project.city}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-ink">
                {project.title}
              </h3>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
