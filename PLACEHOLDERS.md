# MinTay Events — Placeholders To Replace

This site was built with **no real photography or business details available in the repo**
(the `./images` folder was empty at build time), so it ships with elegant CSS-generated
fallback frames wherever a photo is expected. Everything below must be replaced before
launch.

## 1. Images (drop into `/images` using these exact filenames)

The HTML/CSS already reference these paths. If a file is missing, the section
automatically shows a styled gold-bordered placeholder label instead of a broken image —
so the site never looks broken, but you should still add real photography.

| Filename | Used in | Recommended size / orientation |
|---|---|---|
| `images/hero-ballroom.jpg` | Hero background | Wide/landscape, ~2400×1350px, black draped ceiling + chandelier |
| `images/about-styling.jpg` | About section side image | Portrait, ~1200×1500px |
| `images/gallery-1.jpg` … `images/gallery-8.jpg` | Portfolio grid + lightbox | Portrait, ~1200×1500px each (draping, chandeliers, lounge seating, bar activation) |
| `images/owner.jpg` | Contact section background (founder portrait) | Portrait or square, ≥1600px tall. Keep the face in the **upper-right two-thirds** of the frame — on desktop the image is right-aligned and text sits on a dark gradient at the left; on mobile it's top-aligned with text below on a dark gradient. Avoid putting the face in the bottom-left. |
| `images/og-image.jpg` | Open Graph / social share preview | Landscape, exactly 1200×630px |

Optimise all images (compress, serve as `.jpg` or `.webp`, ideally < 300KB each) before
upload — gallery images are lazy-loaded but should still be lightweight.

## 2. Business contact details

Search for these in `index.html`:

- **Phone / WhatsApp number** — currently `+27XXXXXXXXX` / `https://wa.me/27XXXXXXXXX`
  (appears in the Contact section, the footer, and the JSON-LD `telephone` field).
  Replace `XXXXXXXXX` with the real South African mobile number in international
  format, e.g. `https://wa.me/27821234567`.
- **Email address** — currently `hello@mintayevents.co.za` (Contact section,
  footer `mailto:` link is not present but should be added if a different address is
  supplied, and JSON-LD `email` field).
- **Instagram** — already set to `https://www.instagram.com/mintay_events/`. Confirm
  this is correct.
- **Facebook** — already set to `https://www.facebook.com/p/MinTay-Events-100077040351674/`.
  Confirm this is correct.
- **Domain name** — the site currently assumes `https://www.mintayevents.co.za/`
  throughout (`<link rel="canonical">`, Open Graph `og:url`/`og:image`, Twitter card,
  JSON-LD `@id`/`url`/`image`, `robots.txt`, `sitemap.xml`). Update every occurrence
  once the real domain is registered/confirmed.

## 3. Copy to review

All body copy is placeholder text written in the brand's voice, ready to refine:

- **About section** brand story (`#about` in `index.html`).
- **Service descriptions** for Luxury Weddings, Private Parties & Ceremonies, and
  Custom Stationery & Invitations (`#services`).
- **Testimonials** — 3 placeholder quotes with generic attributions
  ("Placeholder Bride, Durban Wedding", etc.) in `#testimonials`. Replace with real
  client quotes and names (with permission), or remove slides you don't have
  approval to publish.

## 4. Structured data & metadata

- `index.html` `<head>` — the `LocalBusiness` JSON-LD block has placeholder
  `telephone` and `email`; update alongside the contact details above.
- Meta description / Open Graph description are elegant placeholder copy — refine
  once final brand messaging is approved.

## 5. Deployment

- `sitemap.xml` and `robots.txt` reference the placeholder domain — update the
  `Sitemap:` line and all `<loc>` URLs once the real domain is live.
- No environment variables, API keys, or backend are required — this is a fully
  static site (HTML/CSS/JS only) deployable as-is to Vercel, Netlify, or
  Cloudflare Pages. See `README.md` for deployment steps.
