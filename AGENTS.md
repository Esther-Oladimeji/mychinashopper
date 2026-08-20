<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# MyChinaShopper — working notes for AI agents

Read this before changing anything. It covers what the business actually is,
which claims on the site are verified, and the traps in this codebase.

## The business

MyChinaShopper is a family-run China sourcing service: finding suppliers,
verifying they're real, inspecting goods before they ship, negotiating, and
coordinating freight. Run by Paul and his sisters; Esther handles copy and
brand direction.

Two audiences matter, in this order:

1. **West African (largely Nigerian) importers** — the core market. Their
   biggest fear is being scammed by a supplier they've only met online. The
   most-engaged social content is about exactly that.
2. Anyone else buying from China, from first samples to full containers.

The differentiator is **being physically in China**. Not "we connect you with
suppliers" — anyone can do that. It's "we walk into the factory and send you
video before your money moves."

### Verified facts

From the public TikTok profile (@mychinashopper), as of August 2026:

- ~1,537 followers, 17.7K likes — this is the main channel by a wide margin
- Bio claims "8+ yrs in China"
- Lists a Lagos address: 17 Favour Plaza, Aspamda Trade Fair
- Names a related business: Ukuibo Group / ukuibovisa.com (visa services)

Instagram (@mychina_shopper) is much smaller — ~34 followers.

**None of the TikTok bio details are on the website yet.** They were found by
reading the public profile, not confirmed by the owners. Do not put the Lagos
address, the "8+ years" claim, or the Ukuibo connection on the site until
someone confirms them. See "Truthfulness" below.

## Truthfulness — the rule that matters most here

Early drafts of this site came from ChatGPT and overstated the business:
invented case studies, a resources section where every item was "coming soon",
and language implying a large established firm.

**Do not invent facts about this business.** Specifically, never fabricate:

- Client projects, order volumes, or case studies
- Years in operation, team size, or office locations
- Testimonials, review counts, or statistics
- Prices, guarantees, or policies (e.g. refunds, fee credits)

Anything not verified belongs in a config field the owners fill in, ideally one
that hides itself when empty. There are already several of these — follow the
pattern rather than hardcoding a plausible-sounding value.

`src/content/site.ts` carries `⚠️` comments on the entries that are still
unconfirmed placeholders. Leave those warnings in place until the values are
actually confirmed.

## Architecture

Next.js 16 (App Router) · React 19 · Tailwind v4 · TypeScript. One static page,
no database, no API routes, no auth.

```
src/
  app/
    layout.tsx      fonts + metadata
    page.tsx        section order + ProfessionalService JSON-LD
    globals.css     design tokens in @theme, .reveal, .eyebrow
    sitemap.ts, robots.ts
  components/       one file per section, plus ui.tsx and Icons.tsx
  content/
    site.ts         ALL copy, prices, contact details
    videos.ts       featured TikTok / Instagram posts
docs/
  brief-original.md the original AI-drafted brief
  launch-plan.md    what shipped in v1, what was cut, and why
```

### Content lives in `src/content/`, not in components

This is the main convention. The owners are not developers and edit
`site.ts` directly. So:

- Never hardcode user-facing copy into a component.
- Keep `site.ts` heavily commented and plain — it's read by non-programmers.
- Sections must hide themselves when their data is empty rather than render an
  empty shell. `projects` and the socials already work this way.
- A `null` social link is hidden, not rendered dead.

### Design system

Tokens are defined in `globals.css` under `@theme`; use the Tailwind classes
they generate (`bg-brand`, `text-ink-muted`, `border-rule`) rather than raw
hex. Brand red `#C62828`, charcoal `#2B2B2B`.

Display headings use `.font-display` (Instrument Serif). Body is Inter. The
editorial serif is deliberate — it reads knowledgeable rather than corporate,
which is the whole brief.

## Traps

**`Reveal` starts at `opacity: 0`.** Everything below the hero is wrapped in
it. If the reveal mechanism breaks, the page goes blank — this has already
happened once. `useInView` therefore fails open on purpose: it reveals
immediately if the element is already on screen, if `IntersectionObserver` is
missing, or if the observer doesn't respond within 1.2s. `globals.css` also
covers no-JS and reduced-motion. **Do not "simplify" those fallbacks away.**

**Some preview browsers don't composite**, so CSS transitions never advance and
`IntersectionObserver` never fires. If you're verifying in a headless pane and
everything reads `opacity: 0`, check with `transition: none` before concluding
the code is broken.

**Instagram can't be embedded.** Its `/embed/` routes send
`X-Frame-Options: DENY`. Instagram entries in `videos.ts` deliberately render
as link-out cards. Don't "fix" this with an iframe — it will render an empty
box. TikTok embeds fine via `https://www.tiktok.com/embed/v2/{id}` and reports
no height, hence the fixed container height.

**`AGENTS.md` is partly generated.** The block above the `END` marker is
rewritten by `next dev`. Edit below it, and commit the block if it reappears.

## Working practices

- `npm run build` and `npx eslint .` must both pass. ESLint fails on
  unescaped apostrophes in JSX — use `&rsquo;`.
- Deploys to **Netlify** as a static site.
- Images go in `public/images/`, referenced from `site.ts`. Compress first —
  target under 300KB. Empty image slots render a styled placeholder via the
  `Frame` component, so missing images never look broken.
- The site must stay fast on a mid-range phone on Nigerian mobile data. That
  constraint is why social embeds are lazy-mounted and why there's no carousel
  library, no animation library, and no web fonts beyond the two.
