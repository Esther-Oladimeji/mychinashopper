"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "./Icons";

/**
 * Sticky WhatsApp button. For this audience WhatsApp is the conversion path,
 * so it follows the visitor down the page instead of sitting in the footer.
 * Appears after the hero so it doesn't compete with the main call to action.
 */
export default function WhatsAppButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message MyChinaShopper on WhatsApp"
      className={`fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-brand py-3.5 pl-4 pr-5 text-sm font-semibold text-white shadow-[0_8px_30px_-6px_rgba(198,40,40,0.6)] transition-all duration-500 hover:bg-brand-dark sm:bottom-8 sm:right-8 ${
        show
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span className="hidden sm:inline">Chat with us</span>
      <span className="sm:hidden">WhatsApp</span>
    </a>
  );
}
