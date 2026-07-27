# Ezza's Portfolio — Notes to Remember

Keep this file in the project folder. It's a running list of things you asked
for, things you still need to fill in, and where to find them in the code.

## ⚠️ Things you still need to replace (not real yet)

| What | Where | Current placeholder |
|---|---|---|
| Email | `index.html` (search `ezza.fatima@example.com`, appears ~4 times) + `js/script.js` line ~208 (mailto in the form) | `ezza.fatima@example.com` |
| WhatsApp number | `index.html` (search `wa.me/923000000000`, appears twice) | `+92 300 0000000` |
| LinkedIn URL | `index.html` (search `linkedin.com/in/ezza-fatima`, appears twice) | `/in/ezza-fatima` |
| Client reviews | `index.html`, Reviews section (~line 234 onward) | 3 sample fictional reviews — swap in real client quotes when you have them |
| Car Rental live link | `js/script.js` line 91, the `link:` field on the "Dream Car Rental" project | Already added — double check it's the exact correct URL |

## ✅ Features already built in

- **Hero section** — matches your reference screenshot style, with your photo,
  floating skill chips, and a role word that cycles DESIGNER / EDITOR / DEVELOPER.
- **About section** — your bio + photo + a 3-point breakdown (Design / Edit / Build).
- **Skills** — 3 tag groups: Graphic Design tools, Video Editing tools, Dev languages.
- **Work section**, 3 tabs:
  - *Graphic Design* — grouped top-to-bottom by type: Posters → Web Banners →
    Branding → Instagram → YouTube Thumbnails, each sized to match its real format
    (posters/branding portrait, banners wide, Instagram tall/mobile, thumbnails 16:9).
  - *Video Editing* — your 6 reels, hover to preview, click for full screen.
  - *Projects* — Ezza's Motel, MyGPT, Dream Car Rental (has a "Visit site" live
    link button), Come & Escape.
- **Reviews** — 3 testimonial cards.
- **Contact form** — opens the visitor's email app pre-filled with their info.
- **Animations** (latest addition):
  - Intro sequence on page load — logo pulse + loading bar, then hero content
    fades/slides in in stages.
  - Scroll-reveal — section titles, cards, skill boxes, review cards, and the
    contact form fade up into view as you scroll down.
  - Hover-grow — buttons, nav links, work cards, tabs, contact links, footer
    links, and the lightbox close button all scale up slightly on hover so it's
    obvious what's clickable.
  - Everything respects "reduced motion" settings for visitors who have that
    turned on in their OS/browser.

## 🗂 File map (where to edit what)

- `index.html` — all page text, section structure, contact info, links.
- `css/style.css` — all colors, spacing, fonts, animations. Color variables are
  at the very top under `:root`.
- `js/script.js` — the data arrays for graphics/videos/projects (add or remove
  items here), the contact form logic, tabs, lightbox, and animations.
- `assets/` — all your images and videos, organized by type.

## 💡 Ideas for later (optional, not done yet)

- Add a downloadable CV/resume button once you have a PDF ready.
- Add real client testimonials once you collect a few.
- Add Google Analytics or a simple visit counter if you want to track traffic.
- If you outgrow single-page and want a blog or case-study pages, that's a
  bigger restructure — just ask when you're ready.

## 🖥 How to run it

No server needed — just double-click `index.html` and it opens in your browser.
For live-reload while editing, install the "Live Server" VS Code extension and
right-click `index.html` → "Open with Live Server".
