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
  const primary = "inline-flex min-h-12 items-center justify-center rounded-full bg-brand px-6 py-3 text-center text-sm font-semibold text-white hover:bg-brand-dark";
  const secondary = "inline-flex min-h-12 items-center justify-center rounded-full border border-rule bg-white px-6 py-3 text-center text-sm font-semibold text-ink hover:border-brand hover:text-brand";
  return (
    <>
      <header className="border-b border-rule bg-white">
        <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <Link href="/" aria-label={book.home}><Logo /></Link>
          <Link href="/" className="text-xs font-semibold text-ink-muted hover:text-brand sm:text-sm">{book.home}</Link>
        </div>
      </header>
      <main className="flex-1">
        <section className="border-b border-rule bg-paper-warm">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 pt-9 pb-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_370px] lg:gap-14 lg:py-16">
            <div>
              <p className="eyebrow mb-4">{book.label} · {book.author}</p>
              <h1 className="font-display max-w-2xl text-[clamp(2.75rem,8vw,5.25rem)] text-ink">{book.name}</h1>
              <p className="mt-5 text-lg leading-snug font-semibold text-brand-dark sm:text-xl">{book.headline}</p>
              <p className="mt-3 max-w-xl text-base/7 text-ink-muted">{book.intro}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {checkout && <a className={primary} href={checkout}>{book.buy}</a>}
                <a className={checkout ? secondary : primary} href={book.sample}>{book.read}</a>
              </div>
              <p className="mt-3 text-xs font-medium text-ink-muted">{book.sampleDetail}</p>
            </div>
            <div className="flex flex-col items-center justify-center rounded-3xl bg-brand-soft py-7 sm:py-9">
              <div className="relative w-[min(52vw,11.25rem)] rounded-[1.4rem] bg-neutral-950 p-[5px] shadow-[0_16px_27px_rgba(43,15,15,.22)] sm:w-[12rem]">
                <Image
                  src={book.cover}
                  alt={book.name + " ebook cover"}
                  width={600}
                  height={851}
                  sizes="(max-width: 639px) 180px, 192px"
                  className="h-auto w-full rounded-[1.125rem]"
                  unoptimized
                />
              </div>
              <p className="mt-5 px-4 text-center text-xs font-semibold text-brand-dark">{book.audience}</p>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16" aria-labelledby="scholarship-inside">
          <h2 id="scholarship-inside" className="font-display text-4xl sm:text-5xl">{book.insideTitle}</h2>
          <ol className="mt-6 grid gap-5 md:grid-cols-3">
            {book.takeaways.map((item, index) => (
              <li key={item.title} className="rounded-2xl border border-rule px-5 py-6">
                <p className="eyebrow" aria-hidden="true">0{index + 1}</p>
                <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm/6 text-ink-muted">{item.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-paper-warm px-5 py-6 sm:px-8">
            <div>
              <h2 className="font-display text-3xl">{book.lastTitle}</h2>
              <p className="mt-2 max-w-md text-sm/6 text-ink-muted">{book.lastBody}</p>
            </div>
            <a className={secondary} href={book.sample}>{book.read}</a>
          </div>
        </section>
      </main>
    </>
  );
}
