export const scholarshipBook = {
  href: "/scholarship-book",
  name: "How My Family Got 9 Scholarships to China",
  label: "Scholarship ebook",
  author: "Esther Oladimeji",
  cover: "/images/scholarship-book-cover.webp",
  sample: "/scholarship-book-preview.pdf",
  // Paste the approved HTTPS checkout link below to enable the Buy button.
  checkoutUrl: null as string | null,
  headline: "Give yourself a real shot at a scholarship to study in China.",
  intro: "See how my family got nine scholarships and learn how to put together an application that stands out.",
  audience: "Written for Nigerian students and their families",
  read: "Read the free preview",
  sampleDetail: "9-page PDF · No signup",
  buy: "Buy the ebook",
  home: "Back to MyChinaShopper",
  homeIntro: "Applying to study in China? See how my family got nine scholarships and how to build your own application.",

};

export function scholarshipCheckoutHref(): string | null {
  if (!scholarshipBook.checkoutUrl) return null;
  try {
    const url = new URL(scholarshipBook.checkoutUrl);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}
