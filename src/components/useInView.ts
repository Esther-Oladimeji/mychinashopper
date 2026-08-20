"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Reports when an element reaches the viewport.
 *
 * Deliberately fails open. Everything that uses this starts hidden, so if the
 * observer never reports back the page would be left blank — which is a far
 * worse outcome than losing an animation. Three guards:
 *
 *   1. Anything already on screen on mount is revealed straight away.
 *   2. If IntersectionObserver is missing entirely, reveal.
 *   3. IntersectionObserver always fires once per observed element shortly
 *      after observing, even when the element is off screen. If that first
 *      callback never arrives, callbacks aren't being delivered at all, so
 *      reveal rather than leave the content invisible.
 *
 * Both fallbacks run on timers rather than requestAnimationFrame, because a
 * browser that isn't painting won't run frame callbacks either — which is
 * exactly the situation guard 3 exists for.
 */
export function useInView<T extends HTMLElement>({
  rootMargin = "0px",
  threshold = 0,
  /** How long to wait for the observer to prove it's working. */
  watchdogMs = 1200,
}: {
  rootMargin?: string;
  threshold?: number;
  watchdogMs?: number;
} = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      setInView(true);
    };

    const supported = typeof IntersectionObserver !== "undefined";

    // Guards 1 and 2, deferred a tick so this stays out of the effect body.
    const immediate = window.setTimeout(() => {
      const rect = el.getBoundingClientRect();
      const onScreen = rect.top < window.innerHeight && rect.bottom > 0;
      if (onScreen || !supported) reveal();
    }, 0);

    let observerResponded = false;
    const observer = supported
      ? new IntersectionObserver(
          ([entry]) => {
            observerResponded = true;
            if (entry.isIntersecting) {
              reveal();
              observer?.disconnect();
            }
          },
          { rootMargin, threshold },
        )
      : undefined;

    observer?.observe(el);

    // Guard 3.
    const watchdog = window.setTimeout(() => {
      if (!observerResponded) reveal();
    }, watchdogMs);

    return () => {
      observer?.disconnect();
      window.clearTimeout(immediate);
      window.clearTimeout(watchdog);
    };
  }, [rootMargin, threshold, watchdogMs]);

  return { ref, inView };
}
