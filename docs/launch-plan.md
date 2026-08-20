# v1 launch plan

What shipped, what was cut, and what to do next. The original AI-drafted brief
is in [`brief-original.md`](brief-original.md).

## The positioning change

The brief describes a generic sourcing company. The Instagram account tells a
sharper story: the audience skews toward West African (largely Nigerian)
importers, and the most-engaged content is about **suppliers who scam buyers**.

So the site leads with the thing that's actually differentiating and actually
true: *we are physically in Guangzhou, so you don't have to wire money to
someone you've only met on WeChat.* Specificity — real cities, real numbers,
real footage — builds the "established company" impression far better than
corporate language does.

## Page order

1. Hero — "Your connection to China" + proof strip
2. About — trimmed from four paragraphs to three
3. How We Help — 7 services, with the sourcing categories folded in
4. **How It Works — 4 steps** (added; not in the brief)
5. Recent Projects — data-driven, prune before launch
6. Inside China — links out to social, no embeds
7. Consultation — 3 tiers
8. FAQ — accordion + FAQ schema for Google
9. Contact — WhatsApp first
10. Footer, plus a sticky WhatsApp button throughout

## What was cut, and why

| Cut | Reason |
| --- | --- |
| **Resources centre** | Every item was "coming soon". A page of coming-soon cards reads as an empty shop. |
| **Market Explorer** | The best idea in the brief, but it's a content project. Seven cards linking nowhere is worse than not having it. Ship in v2 behind two or three real city guides. |
| **Industries as its own section** | Twelve categories reads as "we'll do anything". Cut to six, folded into the services grid. |
| **Instagram embeds** | Instagram sends `X-Frame-Options: DENY` on its embed routes, so its posts can't render inside another site at all. Instagram entries link out instead. TikTok embeds *are* in — see below. |
| **Nav items 6 and 7** | Seven tabs over one page of content oversells. Five. |

## What was added

- **How It Works.** The biggest gap in the brief. A first-time importer has no
  idea what happens after they message you, and that uncertainty is what stops
  them. Likely the highest-converting section on the page.
- **Sticky WhatsApp button.** For this audience WhatsApp *is* the conversion
  path, so it follows the visitor rather than sitting in the footer.
- **"How do I know my money is safe?"** as an eighth FAQ — it's the real
  question behind most enquiries.
- **Structured data.** `ProfessionalService` and `FAQPage` JSON-LD, plus a
  sitemap and robots.txt.
- **Live TikTok embeds** in Inside China, lazy-mounted so they cost nothing
  until the visitor scrolls near them. Two real posts are wired up; add more by
  pasting URLs into `src/content/videos.ts`.

## What the TikTok account changed

The v1 positioning was drawn from Instagram (~34 followers), which suggested a
business at the very beginning. The TikTok account tells a different story:
~1,537 followers and 17.7K likes, a bio claiming **8+ years in China**, a Lagos
address at 17 Favour Plaza, Aspamda Trade Fair, and a linked business (Ukuibo
Group / ukuibovisa.com).

**None of that is on the site yet**, because it was read off a public profile
rather than confirmed by the owners. Each item is worth more than most of the
copy currently on the page:

- "8+ years in China" is a stronger credibility line than anything in the hero.
- A Lagos address means a Nigerian buyer can walk into a real office. For an
  audience whose main fear is being scammed, that may be the single most
  persuasive fact available — but publishing an address is a real-world
  commitment and needs an explicit yes.
- The Ukuibo visa connection may be a useful adjacent service, or a distraction
  from a focused sourcing pitch. That's a positioning call for the owners.

Confirm these, then work them in.

## Before you go live

1. **Prune `projects` in `src/content/site.ts`.** Delete every entry that isn't
   a real job. This matters more than anything else on this list.
2. **Set the consultation prices.** They're placeholders right now.
3. **Add the LinkedIn URL** (or leave it `null` — it hides itself). TikTok is
   already wired up.
4. **Confirm the WhatsApp number** `+86 191 2286 9260` is the one to publish.
5. **Set `SITE_URL`** to the real domain.

## v2, roughly in order of value

1. Real photography throughout — the single biggest visual upgrade available.
2. Market Explorer, once there's real content behind each city.
3. The China Scholarship Guide as a proper lead magnet with email capture.
4. Two or three real project write-ups with photos, as case studies.
5. Cal.com booking for consultations.
6. A contact form as an alternative to WhatsApp, for buyers who prefer email.
