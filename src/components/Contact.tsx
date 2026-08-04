import { contact, whatsappLink } from "@/content/site";
import {
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "./Icons";
import Reveal from "./Reveal";
import { Section } from "./ui";

export default function Contact() {
  const socials = [
    contact.instagram && {
      href: contact.instagram,
      label: "Instagram",
      Icon: InstagramIcon,
    },
    contact.tiktok && { href: contact.tiktok, label: "TikTok", Icon: TikTokIcon },
    contact.linkedin && {
      href: contact.linkedin,
      label: "LinkedIn",
      Icon: LinkedInIcon,
    },
  ].filter(Boolean) as {
    href: string;
    label: string;
    Icon: (p: { className?: string }) => React.ReactElement;
  }[];

  return (
    <Section id="contact">
      <Reveal className="overflow-hidden rounded-3xl bg-ink px-6 py-16 text-center sm:px-12 sm:py-20">
        <p className="eyebrow mb-5 text-brand">Get in touch</p>
        <h2 className="mx-auto max-w-2xl font-display text-4xl sm:text-5xl text-white text-balance">
          Tell us what you&rsquo;re looking for.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/60 text-pretty">
          A product name, a photo, or a link is enough to get started. We reply
          from {contact.base}.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark sm:w-auto"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {contact.whatsapp}
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/50 sm:w-auto"
          >
            <MailIcon className="h-5 w-5" />
            {contact.email}
          </a>
        </div>

        {socials.length > 0 && (
          <div className="mt-12 flex items-center justify-center gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-white"
              >
                <Icon className="h-4.5 w-4.5" />
              </a>
            ))}
          </div>
        )}
      </Reveal>
    </Section>
  );
}
