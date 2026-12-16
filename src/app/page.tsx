import Link from "next/link";
import { scholarshipBook } from "@/content/scholarship-book";
import About from "@/components/About";
import Consultation from "@/components/Consultation";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import InsideChina from "@/components/InsideChina";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import WhatsAppButton from "@/components/WhatsAppButton";
import { SITE_URL, contact, seo } from "@/content/site";

/** Tells Google this is a real business with a real location and contact. */
const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "MyChinaShopper",
  description: seo.description,
  url: SITE_URL,
  email: contact.email,
  telephone: contact.whatsapp,
  areaServed: "Worldwide",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Guangzhou",
    addressCountry: "CN",
  },
  sameAs: [contact.instagram, contact.tiktok, contact.linkedin].filter(Boolean),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
      />

      <Header />

      <main className="flex-1">
        <Hero />
        <aside className="border-y border-rule bg-brand-soft">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
            <p className="max-w-xl text-sm/6 text-ink">{scholarshipBook.homeIntro}</p>
            <Link href={scholarshipBook.href} className="inline-flex min-h-11 items-center font-semibold text-brand-dark underline underline-offset-4">
              {scholarshipBook.label} <span aria-hidden="true" className="ml-2">→</span>
            </Link>
          </div>
        </aside>
        <Services />
        <InsideChina />
        <HowItWorks />
        <About />
        <Projects />
        <Consultation />
        <Faq />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
