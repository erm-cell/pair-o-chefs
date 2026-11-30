# Pair O' Chefs website

Static site: plain HTML, CSS and JS. No build step.

## Files

- `index.html` page content
- `style.css` styles (tokens at the top, see `DESIGN.md`)
- `main.js` menu items, prices, WhatsApp number, EN/ID text
- `logo.svg`, `favicon.svg` brand assets
- `DESIGN.md` colors, type, spacing, components

## Before you publish

1. In `main.js` set `WHATSAPP` and edit `DISHES` (names, prices, photos).
2. In `index.html` replace the sample phone `0812 0000 0000`, email, branch addresses and social links.
3. Optional: replace `logo.svg` with your original logo file (keep the name, or update the `<img>` tags).

## Deploy on GitHub Pages

1. Push all files to a repo.
2. Repo Settings → Pages → Source: `Deploy from a branch` → `main` / `(root)`.
3. Site goes live at `https://<user>.github.io/<repo>/`.
