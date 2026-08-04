import Image from "next/image";
import { ArrowIcon } from "./Icons";

/** Consistent page gutter and max width. */
export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`py-20 sm:py-28 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  align?: "left" | "center";
}) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className="font-display text-4xl sm:text-5xl text-ink text-balance">
        {title}
      </h2>
      {body && (
        <p className="mt-5 text-lg leading-relaxed text-ink-muted text-pretty">
          {body}
        </p>
      )}
    </div>
  );
}

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "ghost";
  external?: boolean;
  className?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: ButtonProps) {
  const styles = {
    primary:
      "bg-brand text-white hover:bg-brand-dark shadow-sm hover:shadow-md hover:-translate-y-0.5",
    outline:
      "border border-rule text-ink bg-white hover:border-ink hover:-translate-y-0.5",
    ghost: "text-ink hover:text-brand",
  }[variant];

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 ${styles} ${className}`}
    >
      {children}
      <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
    </a>
  );
}

/**
 * An image slot. Until a real photo is supplied it renders a quiet branded
 * panel rather than a broken frame — so the layout looks deliberate while
 * you're still gathering imagery.
 */
export function Frame({
  src,
  alt,
  caption,
  placeholderLabel,
  className = "",
  ratio = "aspect-[4/3]",
  priority = false,
}: {
  src?: string | null;
  alt: string;
  /** Shown under the image once a real `src` exists. */
  caption?: string;
  /** Text inside the empty-state panel. Defaults to `caption`, then `alt`. */
  placeholderLabel?: string;
  className?: string;
  ratio?: string;
  priority?: boolean;
}) {
  return (
    <figure className={className}>
      <div
        className={`relative ${ratio} overflow-hidden rounded-2xl bg-paper-warm ring-1 ring-rule`}
      >
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
            priority={priority}
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(198,40,40,0.07),transparent_60%)]"
          >
            <span className="px-4 text-center text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink-faint">
              {placeholderLabel ?? caption ?? alt}
            </span>
          </div>
        )}
      </div>
      {caption && src && (
        <figcaption className="mt-3 text-sm text-ink-faint">{caption}</figcaption>
      )}
    </figure>
  );
}
