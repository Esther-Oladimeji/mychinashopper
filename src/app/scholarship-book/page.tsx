import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Logo from "@/components/Logo";
import { scholarshipBook as book, scholarshipCheckoutHref } from "@/content/scholarship-book";
import { SITE_URL } from "@/content/site";

export const metadata: Metadata = {
  title: book.name,
  description: book.headline + " " + book.audience + ".",
  alternates: { canonical: book.href },
  openGraph: {
    title: book.name,
    description: book.headline,
    url: new URL(book.href, SITE_URL),
    images: [{ url: book.cover, alt: book.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: book.name,
    description: book.headline,
    images: [book.cover],
  },
};

export default function ScholarshipBookPage() {
  const checkout = scholarshipCheckoutHref();
  const primary = "inline-flex min-h-12 items-center justify-center rounded-full bg-brand-dark px-6 py-3 text-center text-sm font-bold text-white hover:bg-ink";
  const secondary = "inline-flex min-h-12 items-center justify-center rounded-full border border-brand-dark px-6 py-3 text-center text-sm font-bold text-brand-dark hover:bg-brand-soft";

  return (
    <>
      <header className="border-b border-rule bg-white">
        <div className="mx-auto flex min-h-14 max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3 sm:px-8">
          <Link href="/" aria-label={book.home}><Logo /></Link>
          <Link href="/" className="text-xs font-semibold text-ink-muted hover:text-brand sm:text-sm">{book.home}</Link>
        </div>
      </header>
      <main className="flex-1 bg-paper-warm">
        <section className="mx-auto grid max-w-6xl lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-8 lg:py-12" aria-labelledby="ebook-title">
          <div className="relative flex justify-center overflow-hidden border-b border-rule bg-brand-soft px-5 py-6 sm:py-9 lg:rounded-[2rem] lg:border-b-0 lg:py-11">
            <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[86%] max-w-md -translate-1/2 rounded-full border border-brand/15" />
            <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[72%] max-w-sm -translate-1/2 rounded-full border border-brand/15" />
            <Image
              src={book.cover}
              alt={book.name + " ebook cover"}
              width={600}
              height={851}
              sizes="(min-width: 1024px) 296px, 188px"
              className="relative h-auto w-[min(52vw,188px)] rounded-r-md rounded-l-sm border-l-2 border-brand-dark shadow-[8px_12px_30px_rgba(76,22,22,.24)] lg:w-[296px]"
              unoptimized
              preload
            />
          </div>
          <div className="px-5 pt-5 pb-8 sm:px-8 lg:px-12 lg:py-10">
            <p className="eyebrow mb-2">{book.label} · {book.author}</p>
            <h1 id="ebook-title" className="font-display max-w-xl text-[clamp(2.3rem,5.2vw,4.5rem)] text-ink">{book.name}</h1>
            <p className="mt-3 max-w-md text-base/6 font-semibold text-brand-dark lg:text-xl/7">{book.headline}</p>
            <p className="mt-2 max-w-md text-sm/6 text-ink-muted lg:text-base/7">{book.intro}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {checkout && <a className={primary} href={checkout}>{book.buy}</a>}
              <a className={checkout ? secondary : primary} href={book.sample}>{book.read}</a>
            </div>
            <p className="mt-2.5 text-xs font-medium text-ink-muted">{book.sampleDetail}</p>
          </div>
        </section>
      </main>
    </>
  );
}
