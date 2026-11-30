# Pair O' Chefs — DESIGN.md

Direction: calm, premium seafood-kitchen feel. Deep navy on warm cream, one serif for headings, one clean sans for body. Layout follows the Eaton Indonesia pattern (top info bar, nav with Products dropdown, hero, two split offers, product grid with cart, tagline band, locations, footer) but with its own look. Palette is taken from the logo.

Reference note: structure only. Eaton's text, images and branding are not reused. Direction is not based on UXKIN examples.

## Color

| Token | Value | Role |
|---|---|---|
| `--navy-900` | `#1F3550` | Primary: buttons, headings, hero and footer background, logo ring |
| `--slate-600` | `#525E6E` | Body text on cream, secondary buttons |
| `--slate-400` | `#8F99A5` | Borders, dividers, decoration only (not text, contrast too low) |
| `--cream-100` | `#F9F5EA` | Page background, text on navy |
| `--cream-200` | `#F1EBDA` | Alternate sections, cards |
| `--white` | `#FFFFFF` | Card surfaces |
| `--focus` | `#C9A24B` | Focus ring and small gold accents (one accent only) |

Contrast: navy on cream 11.6:1, slate on cream 5.9:1, cream on navy 11.6:1. All pass 4.5:1.

## Typography

- Display: Cormorant Garamond (serif), weights 500/600. Matches the serif "Pair O' Chefs" name in the brand sheet.
- Body/UI: Montserrat (sans), weights 400/500/600/700. Matches the logo lettering.
- Scale: 13 / 15 / 17 / 20 / 28 / 40 / 60 px, line height 1.6 body, 1.1 headings.
- Uppercase + letter spacing only for eyebrows, nav and buttons.

## Spacing and shape

- 8px base scale: 8, 16, 24, 32, 48, 80, 112.
- Content width 1200px, side gutter 24px (16px under 480px).
- Radius: 4px buttons and inputs, 12px cards, 999px chips and cart badge.
- Shadow: one soft shadow on cards on hover, none otherwise.

## Components

- Buttons: primary (navy fill, cream text), secondary (outline), quiet (text + arrow). Hover darkens/lifts, focus is a 3px gold ring, disabled at 50% opacity.
- Nav: sticky, cream, dropdown under Menu. Mobile: toggle opens full list.
- Cards: white, 12px radius, placeholder art area, name, short line, price, add-to-cart.
- Cart: badge counter in header (demo, stored in localStorage).
- Footer: navy, logo, contact, socials.

## Imagery

- Logo: `logo.svg` (recreation of the supplied logo; replace with the original file if wanted).
- No stock photos. Placeholder art uses the two-fish motif; swap for real dish photos in `main.js` (`image` field).
- Icons: simple inline SVG line icons, 1.5px stroke, navy.
