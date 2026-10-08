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
