# MyChinaShopper

Marketing site for MyChinaShopper — Next.js 16, React 19, Tailwind v4, TypeScript.
One page, fully static, no database.

## Running it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

```bash
npm run build   # production build
npm run lint    # lint
```

## Changing the words

**Almost everything you'd want to edit lives in [`src/content/site.ts`](src/content/site.ts)** —
copy, prices, contact details, services, projects, FAQs. You don't need to
touch any other file to change what the site says.

A few things in that file are deliberately flagged:

- `projects` — seeded from the AI-drafted brief. **Delete any that aren't real
  jobs.** The section hides itself if the list is empty.
- `consultations` — the prices are placeholders. Set them, or set
  `price: null` on a tier to show "Request pricing" instead.
- `contact.tiktok` / `contact.linkedin` — `null` until you paste the real URLs.
  Any social link left `null` is hidden rather than rendered dead.
- `SITE_URL` — set this to the real domain once you have one. It feeds the SEO
  tags and the sitemap.

## Adding images

The site is built to look intentional without photography: empty image slots
render as a quiet branded panel rather than a broken frame.

To add a real photo:

1. Drop the file into `public/images/`.
2. Point at it from `site.ts` — e.g. `image: "/images/foshan-factory.jpg"`.

Compress before committing (a 4MB phone photo will slow the page down). Aim
for under 300KB per image.

## Structure

```
src/
  app/          layout, page, globals.css, sitemap, robots
  components/   one file per section of the page
  content/      site.ts — all copy and config
docs/
  brief-original.md   the original AI-drafted brief, for reference
  launch-plan.md      what shipped in v1, what's deferred, and why
```

## Featured videos

TikTok posts play inline on the site. To feature one, copy the post URL from
the address bar and paste it into `featuredVideos` in
[`src/content/videos.ts`](src/content/videos.ts) with a short title.

Instagram blocks other sites from embedding its posts (`X-Frame-Options:
DENY`), so Instagram links render as cards that open the post on Instagram
instead. Prefer TikTok for anything you want people to watch without leaving.

Short `vm.tiktok.com` links don't work — open one and copy the full
`www.tiktok.com/@handle/video/123...` URL.

## Deploying

Netlify, as a static site. Push to GitHub, then in Netlify: **Add new site →
Import an existing project**, pick the repo, and accept the detected settings —
[`netlify.toml`](netlify.toml) already pins the build command and Node version.

Add the custom domain under **Domain management** once the domain is bought,
and set `SITE_URL` in `src/content/site.ts` to match.

## For AI agents

[`AGENTS.md`](AGENTS.md) has the project context — what the business is, which
claims are verified, the conventions, and the traps. Most coding agents read it
automatically; if yours doesn't, point it there.

## Scholarship ebook

The landing page is /scholarship-book. Its copy and checkout setting live in
[src/content/scholarship-book.ts](src/content/scholarship-book.ts). Keep the
checkout URL null until there is an approved HTTPS checkout link. Only the free
sample PDF and the cover image belong in public; deliver the paid PDF separately.
