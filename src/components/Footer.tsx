import { contact, nav, whatsappLink } from "@/content/site";
import {
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "./Icons";
import Logo from "./Logo";
import { Container } from "./ui";

export default function Footer() {
  const socials = [
    { href: whatsappLink(), label: "WhatsApp", Icon: WhatsAppIcon },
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
    { href: `mailto:${contact.email}`, label: "Email", Icon: MailIcon },
  ].filter(Boolean) as {
    href: string;
    label: string;
    Icon: (p: { className?: string }) => React.ReactElement;
  }[];

  return (
    <footer className="mt-auto border-t border-rule bg-paper-warm py-14">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm leading-relaxed text-ink-muted">
              On-the-ground sourcing, supplier verification and inspection
              support, based in {contact.base}.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-faint">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-ink-muted transition-colors hover:text-brand"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="text-ink-muted transition-colors hover:text-brand"
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-faint">
              Get in touch
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-muted transition-colors hover:text-brand"
                >
                  {contact.whatsapp}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="break-all text-ink-muted transition-colors hover:text-brand"
                >
                  {contact.email}
                </a>
              </li>
            </ul>

            <div className="mt-5 flex gap-2">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-rule text-ink-muted transition-all duration-300 hover:border-brand hover:bg-brand hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-rule pt-6 text-sm text-ink-faint">
          © {new Date().getFullYear()} MyChinaShopper. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
