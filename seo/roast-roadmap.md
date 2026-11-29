# SEO Roast Roadmap: absolutedental.in (2026-11-29)

Verdict: Google could guess what you are after running your JavaScript. Every AI engine saw nine words: "You need to enable JavaScript to run this app."

Money page: `/` (single page). Conversion: WhatsApp booking request and the patient signup form.

| # | Tier | Issue | Revenue impact | Fix | Owner | Status |
|---|---|---|---|---|---|---|
| 1 | FATAL | Page was client-rendered only: raw HTML had 9 words for GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, DuckDuckBot | Invisible to ChatGPT search, Perplexity, Claude, DuckDuckGo and slow/unreliable for Google; no one can recommend a dentist they can't read | Build-time prerender (`src/entry-server.jsx`, `scripts/prerender.mjs`); HTML now has 1,119 words, client hydrates | agent | shipped in PR |
| 2 | FATAL | `robots.txt` and `sitemap.xml` returned 404 | Crawlers get no sitemap pointer; new domain discovery relies on luck | Generated at build from `src/site.js` | agent | shipped in PR |
| 3 | REVENUE | Title "Absolute Dental Online \| Dr. Prachi Laddha · India" had no searched phrase | Loses the click for "online dental consultation" queries | "Online Dental Consultation in India \| Dr. Prachi Laddha, BDS" | agent | shipped in PR |
| 4 | REVENUE | No canonical, `www` served a duplicate 200 | Two hosts split signals for a brand-new domain | `rel=canonical` + `.htaccess` 301 www → apex | agent | shipped in PR |
| 5 | REVENUE | No structured data, no Open Graph | No entity for Google/AI to attach the doctor, phone and FAQs to; WhatsApp/Facebook shares show no preview | `MedicalBusiness` + `Person` + `FAQPage` JSON-LD (built from the same FAQ array the page shows) and OG/Twitter tags | agent | shipped in PR |
| 6 | REVENUE | Domain is hours old and not in any index | Zero organic traffic until submitted | Verify in Google Search Console and Bing Webmaster Tools (DNS TXT in Hostinger), submit `sitemap.xml`, request indexing of `/` | owner (Pritam/Jayesh) | next |
| 7 | REVENUE | Spoofed Googlebot/Bingbot user-agents get 403 from Hostinger CDN (real bot IPs should pass) | If real bots are also blocked, the site never indexes | After #6, run URL Inspection (GSC) and URL Inspection (Bing); if blocked, ask Hostinger support to allowlist verified bots | owner | next |
| 8 | COMPOUNDING | Zero referring domains, zero reviews tied to this domain | No authority for "online dentist India" type queries | Google Business Profile for the online service (service-area, no address), link the site from Instagram bio and the YouTube channel, add listings on Practo/Justdial/Lybrate with the URL | Dr. Prachi | next |
| 9 | COMPOUNDING | No State Dental Council registration number on site | Medical YMYL trust signal missing for Google and patients | Add number to About + footer + `Person` JSON-LD (`identifier`) | Dr. Prachi | blocked on number |
| 10 | COMPOUNDING | Fees not published ("shared on WhatsApp") | AI engines can't quote a price, so they recommend a clinic that lists one | Publish the consultation fee as text; add `Offer` to JSON-LD | Dr. Prachi | decision |
| 11 | COMPOUNDING | One page only | Nothing to rank for specific concerns (toothache, gum bleeding, RCT second opinion) | Add 3-5 concern pages written by Dr. Prachi, each linking to booking | Dr. Prachi | later |

## Fluff (ignore until rows above ship)
- All photos are stock; replace with real clinic/portrait photos (also a trust fix, do it with #9).
- Hero image alt texts are generic.
- `<noscript>` message still precedes content in HTML.
