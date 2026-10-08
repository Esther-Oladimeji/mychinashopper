import { contact, insideChina } from "@/content/site";
import { featuredVideos, resolveVideos } from "@/content/videos";
import { InstagramIcon, TikTokIcon } from "./Icons";
import Reveal from "./Reveal";
import { Button, Section } from "./ui";
import VideoWall from "./VideoWall";

export default function InsideChina() {
  const videos = resolveVideos(featuredVideos);
  const hasVideos = videos.length > 0;
  const [featuredVideo, ...supportingVideos] = videos;

  const socials = [
    contact.tiktok && {
      href: contact.tiktok,
      label: "TikTok",
      handle: contact.tiktokHandle,
      Icon: TikTokIcon,
    },
    contact.instagram && {
      href: contact.instagram,
      label: "Instagram",
      handle: contact.instagramHandle,
      Icon: InstagramIcon,
    },
  ].filter(Boolean) as {
    href: string;
    label: string;
    handle: string;
    Icon: (p: { className?: string }) => React.ReactElement;
  }[];

  const intro = (
    <>
      <p className="eyebrow mb-4">{insideChina.eyebrow}</p>
      <h2 className="font-display text-4xl sm:text-5xl text-ink text-balance">
        {insideChina.heading}
      </h2>
      <p className="mt-5 text-lg leading-relaxed text-ink-muted text-pretty">
        {insideChina.body}
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        {socials.map(({ href, label, handle, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full border border-rule bg-white py-2.5 pl-3 pr-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-white transition-colors duration-300 group-hover:bg-brand">
              <Icon className="h-4 w-4" />
            </span>
            <span className="text-left leading-tight">
              <span className="block text-sm font-semibold text-ink">
                {label}
              </span>
              <span className="block text-xs text-ink-faint">{handle}</span>
            </span>
          </a>
        ))}
      </div>
    </>
  );

  const topicGrid = (
    <ul className="grid gap-px overflow-hidden rounded-2xl bg-rule ring-1 ring-rule sm:grid-cols-2">
      {insideChina.topics.map((topic) => (
        <li
          key={topic}
          className="flex items-center gap-3 bg-white p-6 transition-colors duration-300 hover:bg-brand-soft"
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
          <span className="font-medium text-ink">{topic}</span>
        </li>
      ))}
    </ul>
  );

  // With videos, they lead and the intro sits above them full-width.
  // Without, we fall back to the two-column intro + topic grid.
  if (hasVideos) {
    return (
      <Section id="inside-china" className="bg-paper-warm">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <Reveal className="lg:col-span-5">
            {intro}

            {contact.tiktok && (
              <div className="mt-10">
                <Button href={contact.tiktok} external variant="outline">
                  {insideChina.ctaLabel}
                </Button>
              </div>
            )}
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <p className="mb-5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-brand">
              {insideChina.featuredLabel}
            </p>
            <VideoWall videos={[featuredVideo]} compact />
          </Reveal>
        </div>

        <Reveal delay={80} className="mt-16">
          {topicGrid}
        </Reveal>

        {supportingVideos.length > 0 && (
          <Reveal delay={120} className="mt-16">
            <p className="mb-5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-brand">
              {insideChina.moreLabel}
            </p>
            <VideoWall videos={supportingVideos} compact />
          </Reveal>
        )}
      </Section>
    );
  }

  return (
    <Section id="inside-china">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">{intro}</Reveal>
        <Reveal delay={120} className="lg:col-span-7">
          {topicGrid}
        </Reveal>
      </div>
    </Section>
  );
}
