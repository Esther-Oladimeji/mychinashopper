/**
 * ---------------------------------------------------------------------------
 * MyChinaShopper — site content
 * ---------------------------------------------------------------------------
 * Everything you're likely to want to change lives in this one file: copy,
 * prices, contact details, services, projects, FAQs.
 *
 * You don't need to touch any other file to update the words on the site.
 * Edit here, save, and the page updates.
 * ---------------------------------------------------------------------------
 */

/** Change this once you buy a domain. Used for SEO tags and the sitemap. */
import { scholarshipBook } from "./scholarship-book";

export const SITE_URL = "https://mychinashopper.com";

export const contact = {
  whatsapp: "+86 191 2286 9260",
  /** Same number, digits only — this is what the WhatsApp link uses. */
  whatsappDigits: "8619122869260",
  email: "mychinashopper@gmail.com",
  instagram: "https://www.instagram.com/mychina_shopper/",
  instagramHandle: "@mychina_shopper",
  tiktok: "https://www.tiktok.com/@mychinashopper" as string | null,
  tiktokHandle: "@mychinashopper",
  // TODO: paste the real LinkedIn URL. Any link left as null is hidden from
  // the site automatically rather than rendering as a dead link.
  linkedin: null as string | null,
  /** Where we're based. Specific beats vague — it's the whole point. */
  base: "Guangzhou, China",
};

/** Pre-filled WhatsApp message so enquiries arrive with context. */
export const whatsappLink = (
  message = "Hi MyChinaShopper, I'd like help sourcing a product from China.",
) => `https://wa.me/${contact.whatsappDigits}?text=${encodeURIComponent(message)}`;

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Inside China", href: "#inside-china" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Consultation", href: "#consultation" },
  { label: "FAQ", href: "#faq" },
  { label: scholarshipBook.label, href: scholarshipBook.href },
];

export const hero = {
  eyebrow: "On the ground in Guangzhou",
  title: "Your connection to China.",
  body: "Sourcing products, verifying suppliers, inspecting orders before they ship. We're physically here — visiting the factories and markets your goods actually come from — so you can buy from China with your eyes open.",
  primaryCta: "Start sourcing",
  secondaryCta: "Book a consultation",
};

/** Short proof points under the hero. Keep these true and specific. */
export const trustPoints = [
  { value: "Guangzhou", label: "Where we're based" },
  { value: "Factory-verified", label: "Before you pay a deposit" },
  { value: "Photos & video", label: "From every visit" },
  { value: "Sample to container", label: "Any order size" },
];

export const about = {
  heading: "We don't just introduce you to a supplier.",
  body: [
    "MyChinaShopper exists to make buying from China less of a gamble. Most buyers are working from a WhatsApp contact, a website listing, or a supplier they've never met — and the first time they see the goods is when the container is already paid for.",
    "Being on the ground changes that. We visit factories, walk the wholesale markets, inspect products, verify that a supplier is who they claim to be, and send you photos and video before your money moves.",
    "Whether you're buying your first samples or importing full containers, you get someone in China acting on your side of the table.",
  ],
  /** Add an image later: drop a file in /public/images and put the path here. */
  image: null as string | null,
  imageCaption: "Wholesale market visit, Guangzhou",
};

export const services = [
  {
    title: "Product Sourcing",
    body: "We find manufacturers and wholesalers that actually match your product spec, quantity and budget — not just whoever ranks highest on Alibaba.",
    icon: "search",
  },
  {
    title: "Supplier Verification",
    body: "Before you send a deposit, we confirm the supplier is real: registered business, actual premises, and the capacity to make what they're promising.",
    icon: "shield",
  },
  {
    title: "Product Inspection",
    body: "We check quality, specification and quantity before your goods ship — with photos and video sent to you, not a summary you have to trust.",
    icon: "check",
  },
  {
    title: "Factory & Market Visits",
    body: "We go to the factory or market in person and walk you through it, so you see where your product is being made.",
    icon: "building",
  },
  {
    title: "Price Negotiation",
    body: "We negotiate directly with suppliers in Mandarin, at local rates, without the foreign-buyer markup.",
    icon: "tag",
  },
  {
    title: "Shipping Coordination",
    body: "We coordinate freight with trusted partners and keep you updated from the factory floor to your port.",
    icon: "ship",
  },
  {
    title: "Translation & Communication",
    body: "We handle the back-and-forth with your supplier so nothing important gets lost between English and Mandarin.",
    icon: "chat",
  },
];

/**
 * The step-by-step. This is the section first-time importers need most —
 * it answers "what actually happens after I message you?"
 */
export const steps = [
  {
    title: "Tell us what you need",
    body: "Message us on WhatsApp with your product, target quantity and budget. A photo or a link is enough to start.",
  },
  {
    title: "We source and quote",
    body: "We identify suitable suppliers, negotiate pricing, and come back to you with real options and real costs.",
  },
  {
    title: "We verify and inspect",
    body: "We visit, confirm the supplier is legitimate, and check the goods against your spec. You get photos and video before payment.",
  },
  {
    title: "We ship it to you",
    body: "We coordinate freight with trusted partners and keep you updated until your order arrives.",
  },
];

/**
 * Six focused categories reads more credible than twelve.
 * Add or swap as your real mix changes.
 */
export const industries = [
  "Fashion & Apparel",
  "Furniture & Home",
  "Electronics",
  "Packaging",
  "Beauty",
  "Hotel & Hospitality Supplies",
];

/**
 * ⚠️ CONFIRM BEFORE YOU GO LIVE ⚠️
 * These came from the AI-drafted brief. Delete every entry that is NOT a real
 * job you've done. An invented case study is the fastest way to lose the exact
 * trust this site is built to earn — and it's the section serious buyers read
 * hardest.
 *
 * The section hides itself automatically if this list is empty, so it's safe
 * to cut it down to two real projects, or to none for now.
 */
export const projects = [
  { title: "Children's School Bags", city: "Yiwu", image: null as string | null },
  { title: "Hotel Furniture", city: "Foshan", image: null as string | null },
  { title: "Custom Packaging", city: "Guangzhou", image: null as string | null },
  { title: "Industrial Components", city: "Zhejiang", image: null as string | null },
  { title: "Home Décor", city: "Foshan", image: null as string | null },
];

export const insideChina = {
  eyebrow: "Proof from the ground",
  heading: "See what we see in China",
  body: "We document market walkthroughs, factory visits, product spotlights, and the scams to watch for. It helps you judge suppliers with evidence, not guesswork.",
  featuredLabel: "Featured from TikTok",
  moreLabel: "More from China",
  ctaLabel: "Watch more on TikTok",
  topics: [
    "Market walkthroughs",
    "Factory visits",
    "Product spotlights",
    "China business tips",
    "Canton Fair",
    "Avoiding supplier scams",
  ],
};

/**
 * ⚠️ SET YOUR REAL PRICES BEFORE LAUNCH ⚠️
 * These are placeholders. Set `price: null` on any tier to show
 * "Request pricing" instead of a number.
 */
export const consultations = [
  {
    name: "30-Minute Consultation",
    price: "$35",
    body: "A focused call for a specific question — a product, a supplier, a quote you want a second opinion on.",
    features: [
      "Live call on WhatsApp or Zoom",
      "One product or supplier reviewed",
      "Written summary afterwards",
    ],
    featured: false,
  },
  {
    name: "60-Minute Consultation",
    price: "$60",
    body: "A full session for planning an order end to end — sourcing strategy, pricing, and what shipping will realistically cost.",
    features: [
      "Live call on WhatsApp or Zoom",
      "Multiple products or suppliers",
      "Sourcing and shipping plan",
      "Written summary afterwards",
    ],
    featured: true,
  },
  {
    name: "Custom Business Consultation",
    price: null as string | null,
    body: "Ongoing support for businesses importing regularly, or anyone planning a buying trip to China.",
    features: [
      "Scoped to your business",
      "Multi-session or retainer",
      "Trip and Canton Fair planning",
    ],
    featured: false,
  },
];

/**
 * Small print under the consultation tiers. Set to null to hide it.
 * If you decide to credit consultation fees against a first order, this is
 * where to say so — but only once you've actually agreed that as a policy.
 */
export const consultationNote =
  "Book on WhatsApp and we'll agree a time that works across your timezone and ours.";

export const faqs = [
  {
    q: "Can you work with a supplier I've already found?",
    a: "Yes. Plenty of clients come to us with a supplier they found online and want checked before they pay. We'll verify the company is real, visit if needed, and review the quote.",
  },
  {
    q: "Can you inspect products before I pay?",
    a: "Yes — this is one of the main reasons people work with us. We inspect against your specification and send photos and video so you can decide with evidence rather than a promise.",
  },
  {
    q: "Can you source samples?",
    a: "Yes. Samples are usually the right first step, and we can consolidate samples from several suppliers into one shipment to keep the cost down.",
  },
  {
    q: "Can you negotiate prices for me?",
    a: "Yes. We negotiate in Mandarin, in person where it helps, and at the price a local buyer would pay rather than the rate quoted to a foreign buyer.",
  },
  {
    q: "Do you work with individuals as well as businesses?",
    a: "Both. We help individuals buying their first samples and businesses importing containers regularly.",
  },
  {
    q: "I've never imported before. Can you help?",
    a: "Yes, and first-time importers are a large part of who we work with. We'll walk you through what happens at each stage so you're never guessing what comes next.",
  },
  {
    q: "Can you visit a factory for me?",
    a: "Yes. We travel to factories and wholesale markets across China and report back with photos and video from the visit.",
  },
  {
    q: "How do I know my money is safe?",
    a: "We never ask you to send money to a supplier you haven't verified. We check the business is registered and real before any deposit, and we'll tell you plainly when something looks wrong.",
  },
];

export const seo = {
  title: "MyChinaShopper — Product Sourcing & Supplier Verification in China",
  description:
    "On-the-ground sourcing support in China. We find suppliers, verify they're real, inspect your goods before they ship, and coordinate delivery. Based in Guangzhou.",
  keywords: [
    "China sourcing agent",
    "supplier verification China",
    "product inspection China",
    "Guangzhou sourcing agent",
    "Yiwu sourcing",
    "import from China",
  ],
};
