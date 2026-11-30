# Pair O' Chefs website

Static site: plain HTML, CSS and JS. No build step.

## Files

- `index.html` page content
- `style.css` styles (tokens at the top, see `DESIGN.md`)
- `main.js` menu items, prices, EN/ID text
- `checkout.html`, `checkout.js` invoice page (cart goes here)
- `config.js` WhatsApp number, store details, QRIS image name, bank details
- `qris.png` YOUR QRIS image (add it yourself)
- `apps-script.gs` code for the Google Sheet order log (not used by the site; you paste it into Google)
- `logo.png`, `favicon.png` brand assets
- `DESIGN.md` colors, type, spacing, components

## Before you publish

1. In `config.js` set the WhatsApp number, store details and bank account.
2. Add your QRIS image to the repo as `qris.png`.
3. In `main.js` edit `DISHES` (names, prices, photos).
4. In `index.html` replace the sample phone `0812 0000 0000`, email, branch addresses and social links.
5. Optional: replace `logo.png` with your original logo file (keep the name, or update the `<img>` tags).

## Order log (Google Sheet)

Every order becomes one row: PENDING when placed, PAID_CLAIMED when the customer taps "I've paid", CANCELLED if cancelled. The Flag column warns if two open orders have the same total.

1. Create a Google Sheet. Menu Extensions → Apps Script.
2. Delete the sample code, paste in `apps-script.gs`. Change `TOKEN` to a random word. Optionally set `NOTIFY_EMAIL`.
3. Deploy → New deployment → type Web app. Execute as: Me. Who has access: Anyone. Deploy, allow access, copy the Web app URL.
4. In `config.js` set `orderLogUrl` to that URL and `orderLogToken` to the same word as `TOKEN`.
5. If you change the script later, use Deploy → Manage deployments → edit → New version.

The token sits in public code, so it only stops casual spam. Still check each payment in your bank or QRIS history before you send the receipt.

## Deploy on GitHub Pages

1. Push all files to a repo.
2. Repo Settings → Pages → Source: `Deploy from a branch` → `main` / `(root)`.
3. Site goes live at `https://<user>.github.io/<repo>/`.
