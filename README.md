# Legal Khata — Website

A static, multi-page website (HTML/CSS/vanilla JS — no build step required).

## What's included
- `index.html` — homepage (hero, country selector, services, how it works, testimonials, FAQ, 7 embedded YouTube videos, blog preview, enquiry popup, contact form)
- `india.html`, `australia.html`, `canada.html`, `usa.html` — country landing pages with country-specific services, process, documents, pricing note, FAQs and disclaimer
- `services/india-gst-registration.html` — a full service-page **template example** (overview, eligibility, documents, process, timeline, FAQs, related services). Duplicate this file's structure to build out the remaining ~70 service pages listed in the brief (see "Extending the site" below).
- `about.html`, `contact.html`, `blog.html` — supporting pages
- `privacy.html`, `terms.html`, `disclaimer.html` — legal pages
- `sitemap.xml`, `robots.txt`, `site.webmanifest` — SEO/PWA basics
- `assets/css/style.css` — full design system (colors, type, components)
- `assets/js/main.js` — country switcher, enquiry popup, FAQ accordion, mobile nav, form handling
- `assets/images/` — your logo, transparent logo mark, and generated favicons (`favicon.ico` + PNG sizes)
- `_build_scripts/` — the Python templates used to generate the country/legal pages, kept for reference if you want to regenerate or extend pages programmatically (safe to delete if not needed)

## How to host it
This is a static site — upload the folder as-is to any static host:
- **Netlify / Vercel**: drag-and-drop the folder, or connect a Git repo.
- **GitHub Pages**: push to a repo and enable Pages on the root.
- **Any traditional web host / cPanel**: upload contents to `public_html/`.

Because internal links use root-relative paths (e.g. `/india.html`, `/assets/css/style.css`), the site should be deployed at a **domain root** (e.g. `https://www.legalkhata.com/`), not a subfolder — otherwise update the paths accordingly.

## Before going live — important
1. **Enquiry form backend**: the form currently *simulates* a successful submission in the browser (see `assets/js/main.js`, `initForms()`). It does **not** actually email `infolegalkhata@gmail.com` yet. Wire it to a real backend/email API, for example:
   - A serverless function (Netlify Forms, Vercel Function, AWS Lambda) that sends via SendGrid/Postmark/SES, or
   - A form service like Formspree/Netlify Forms pointed at your inbox.
   Never put SMTP credentials or API keys directly in this front-end JS.
2. **Spam protection**: add a CAPTCHA (e.g. Google reCAPTCHA or hCaptcha) and basic rate limiting on the backend endpoint.
3. **Analytics**: add your Google Analytics / GA4 snippet and Search Console verification tag to the `<head>` of each page (or centralize via a small include if you move to a static site generator).
4. **Domain & favicon**: `sitemap.xml`, `robots.txt` and canonical tags reference `https://www.legalkhata.com/` — update if your final domain differs.
5. **Content review**: verify every stat, claim and disclaimer against your actual credentials before publishing (no employee counts, client counts, years-in-business or certifications have been invented — add only verified figures).

## Extending the site (more service pages, more articles)
The brief calls for 1,000+ word pages for every service across 4 countries — that's ~70+ pages. To keep this maintainable:
1. Copy `services/india-gst-registration.html` as a starting template.
2. Update the title, meta description, canonical URL, breadcrumb, hero copy, and each section (overview, eligibility, documents, process, timeline, FAQs, related services).
3. Add the new URL to `sitemap.xml` and link it from the relevant country page's service grid.

If you'd like, the same Python templating approach in `_build_scripts/build_countries.py` can be adapted to batch-generate the remaining service pages from a data table instead of hand-writing each one.

## Design system reference
- **Colors**: ledger navy (`--ink-900`), brass gold accent (`--brass-500`), customs-stamp red (`--stamp-red`) used for the country selector, cream/paper background.
- **Type**: Fraunces (headings), Inter (body), IBM Plex Mono (labels/data/stamps) — loaded from Google Fonts.
- **Signature element**: the country selector and "stamp" badges are styled like customs/passport stamps — a nod to Legal Khata's international, document-driven work.

## Video embeds
All 7 requested YouTube videos are embedded (lazy-loaded iframes) on the homepage under "Legal Khata video library."

## Social links
WhatsApp, Facebook, X, Instagram, YouTube, Justdial and Google links are wired in the top bar and footer of every page, opening in new tabs.
