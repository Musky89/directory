# FixLocal

Front-end prototype for **FixLocal** — a South African local services directory (plumbers, electricians, handymen, and more). Verified pros, real reviews, WhatsApp-first contact.

Built with **React 19**, **Vite 8**, **TypeScript**, **Tailwind CSS v4**, and **react-router-dom**. Visual design follows the high-fidelity reference: editorial bento hero, marquee, glass cards, and navy trust bands.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run lint
npx tsc -b
```

## Pages

| Route | Description |
| ----- | ----------- |
| `/` | Homepage — editorial hero, categories, testimonials, trust band |
| `/search` | Search results with filters and map/list |
| `/p/:slug` | Provider profile |
| `/for-providers` | Provider landing + pricing |
| `/onboarding` | Multi-step provider signup flow |
| `/dashboard` | Provider dashboard preview |
| `/how-it-works` | Full homeowner journey guide |
| `/trust` | Trust & verification |
| `/quote` | Homeowner quote / match flow |

## Design system

- Tokens in `src/index.css` (`@theme`): ink, page, surface, primary, navy, amber
- Utilities: `fixlocal-mesh`, `fl-glass`, `fl-btn-primary`, `fl-section-kicker`
- Components: `HomeHeroEditorial`, `FixBriefSearch`, `MarqueeStrip`, `TestimonialWall`, `SearchResultRow`

Mock data lives in `src/data/mockData.ts`.
