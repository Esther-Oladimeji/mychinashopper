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
  intro: "My siblings and I received nine scholarships between us. We didn’t all take the same route, and the awards didn’t all cover the same costs. I wrote this guide to show you how to find an award that fits and put together an application that gives the university a reason to choose you.",
  audience: "Written for Nigerian students and their families",
  read: "Read the free preview",
  sampleDetail: "9-page PDF · No signup",
  buy: "Buy the ebook",
  home: "Back to MyChinaShopper",
  homeIntro: "Applying to study in China? See how my family got nine scholarships and how to build your own application.",
  insideTitle: "What you’ll be able to do",
  takeaways: [
    { title: "Find funding that fits", body: "See which routes fit what you want to study and what your family can afford. Know the difference between a tuition waiver and funding that also covers a room or gives you a monthly allowance." },
    { title: "Make your application stand out", body: "Write a study plan that sounds like you, prepare your documents and keep track of what to send. Use the supervisor email template when a programme asks you to make contact." },
    { title: "Know when you’ve actually been funded", body: "Tell admission from a confirmed scholarship, compare what two offers would cost, and use the worked budget to plan your first month in China." },
  ],
  lastTitle: "Start with the free preview.",
  lastBody: "Read my family’s story and a sample of the scholarship chapter before you decide.",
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
