"use client";

import { useInView } from "./useInView";

/**
 * Fades content up as it scrolls into view.
 *
 * `as` lets the revealed element be the real semantic element (e.g. an `li`
 * inside a list) instead of an extra wrapper div. Content is never left
 * hidden: see `useInView` for the fallbacks, and `.reveal` in globals.css for
 * the no-JS and reduced-motion cases.
 */
export default function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  /** Stagger, in milliseconds, for items in a grid. */
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article" | "section";
}) {
  const { ref, inView } = useInView<HTMLElement>({
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px",
  });

  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={`reveal ${className}`}
      data-visible={inView ? "true" : undefined}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
