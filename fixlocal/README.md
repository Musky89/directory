# FixLocal — front-end prototype

A premium, production-quality front-end prototype for **FixLocal**, a South
African local services directory: plumbers, electricians, handymen, carpenters,
painters and repair specialists — verified, reviewed and ready on WhatsApp.

Built with React + Vite + Tailwind CSS, with a React Router-based multi-page
structure and zero stock-photo dependencies (all imagery is generated from the
brand system).

## Stack

- **React 19** + **Vite 8**
- **Tailwind CSS 3** (custom theme: charcoal `#111827`, cream `#F8F5EF`, trust green `#127C56`, mint `#E7F6EF`, amber `#F6A623`)
- **react-router-dom** for routing
- **lucide-react** for icons
- **Inter** + **Manrope** via Google Fonts

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to /dist
npm run lint
```

## Pages

| Path | Page | Component |
| ---- | ---- | --------- |
| `/` | Homepage | `src/pages/HomePage.jsx` |
| `/search` | Search results | `src/pages/SearchPage.jsx` |
| `/provider/:id` | Provider profile | `src/pages/ProviderPage.jsx` |
| `/for-pros` | List your business (provider landing + pricing) | `src/pages/ForProsPage.jsx` |
| `/dashboard` | Provider dashboard preview | `src/pages/DashboardPage.jsx` |

## Reusable components

All in `src/components/`:

- `Header` / `Footer` / `PageShell`
- `Logo`
- `SearchBar` (with service + suburb autosuggest)
- `CategoryCard`
- `ProviderCard` (list + grid layouts)
- `ProviderCover` (branded decorative cover used in place of stock photography)
- `TrustBadge`
- `Stars` (supports half-stars)
- `Avatar` (deterministic initials avatar)
- `ReviewCard`
- `PricingCard`
- `DashboardMetric`

## Mock data

All providers, categories, suburbs, reviews, dashboard metrics and pricing live
in `src/data/mockData.js`. South African locations and trade-specific copy
(PIRB, Wireman's Licence, SAQCC, Centurion D5, IBR roofing, etc.) are used
throughout to make the prototype feel real.

## Notes on the design system

- Two display sizes (`display-1`, `display-2`) and a custom `font-display`
  (Manrope) for headings, with Inter for body.
- Soft shadow ramp (`shadow-soft`, `shadow-card`, `shadow-cardHover`,
  `shadow-glow`, `shadow-amberGlow`) used consistently for elevation.
- Custom utility classes: `.btn-primary`, `.btn-ghost`, `.btn-amber`,
  `.btn-dark`, `.btn-whatsapp`, `.chip`, `.chip-mint`, `.chip-amber`, `.card`,
  `.input`, `.section`, `.eyebrow`.
- Fully responsive — mobile-first, with sheet-style filters on `/search` and
  collapsible navigation in the header.
