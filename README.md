# MinTay Events — Marketing Website

A static, single-page marketing site for MinTay Events, a bespoke luxury event
planning and decor company serving Durban & Richards Bay, KwaZulu-Natal.

Built with semantic HTML5, modern CSS (custom properties, grid/flexbox), and
vanilla JavaScript — no build step, no framework, no dependencies.

## Structure

```
index.html          Single page: hero, about, services, portfolio, testimonials, contact
css/styles.css       All styles (black/gold/white brand system, responsive, animations)
js/main.js           Nav toggle, sticky header, scroll reveal, gallery lightbox, testimonial carousel
images/              Photography (see PLACEHOLDERS.md for expected filenames)
PLACEHOLDERS.md      Everything that needs real content before launch
robots.txt           Search engine crawl rules
sitemap.xml          Sitemap for the single page
```

## Before launch

Read **PLACEHOLDERS.md** — it lists every image, phone number, email address,
domain reference, and placeholder copy block that needs real content.

## Local preview

No build step required. From this directory, run any static file server, e.g.:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploying

This is a static site — deploy the repository root as-is.

### Vercel
1. Import the repository at https://vercel.com/new
2. Framework preset: **Other** (no build command)
3. Output/root directory: `.` (repo root)
4. Deploy

### Netlify
1. New site from Git → select this repository
2. Build command: *(leave blank)*
3. Publish directory: `.`
4. Deploy

### Cloudflare Pages
1. Create a project → connect this repository
2. Framework preset: **None**
3. Build output directory: `/`
4. Deploy

No environment variables or server are required — the Contact section uses direct
`mailto:`, `wa.me`, Instagram and Facebook links instead of a backend form.
