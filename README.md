
# GoVanGoes — Brand Master Flash Static Site
Date: 2025-08-16

A no-build, static website for GoVanGoes (Cloutlandish LLC). Brand palette, merch, EPK, and a discount wheel are baked in.

## Pages
- `index.html` — Hero banner + CTAs + Discount wheel
- `about.html` — Brand story, mission, visual/sonic identity
- `music.html` — Feature tracks with streaming buttons
- `videos.html` — YouTube embeds (swap your IDs)
- `merch.html` — 4 product cards per your plan
- `tour.html` — Events table with ticket links
- `press.html` — EPK: one-liner, target, Pareto, timeline
- `contact.html` — Booking form (Formspree/Netlify)
- `brand-master-flash.html` — Brand Master Flash overview

## Brand Tokens
- Gold `#FFD700`, Black `#0D0D0D`, Neon `#B722FF`, Sunflower `#F6C700`, Pink `#FF80B5`, Electric Blue `#3ABEFF`

## Deploy (Vercel/Netlify/GitHub Pages)
- **Vercel:** New Project → Other → set root to this folder → Deploy.
- **Netlify:** Drag-and-drop this folder on app.netlify.com → Deploy.
- **GitHub Pages:** Push to a repo → Settings → Pages → set branch to `main`/`docs`.

## Squarespace (two options)
1) Recreate sections with Code Blocks and copy/paste markup; or
2) Host this static site at a subdomain (e.g., `app.govangoes.com`) and link from your main nav.

## Configure
- **YouTube:** Replace `VIDEO_ID` values in `index.html` and `videos.html`.
- **Streaming Buttons:** Swap `#` with your platform links in `music.html`.
- **Merch Buttons:** Replace `#` with your store URLs in `merch.html`.
- **Contact Form:** Change `action` in `contact.html` to your Formspree/Netlify endpoint.
- **Wheel:** Codes live in `app.js` — edit labels/codes as needed.

## Accessibility
- Semantic HTML, labels, and accessible color contrast on dark backgrounds.
- Mobile nav is keyboard/touch friendly.

## Notes
- All styling is in `style.css`. No frameworks or build tools required.
- Placeholder images are in `/assets`. Swap with your real artwork.
