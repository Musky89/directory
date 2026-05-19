# AGENTS.md

## Cursor Cloud specific instructions

This is a **React + TypeScript + Vite** single-page application (FixLocal — a South African local services marketplace). There is no backend, database, or Docker infrastructure; all data is hardcoded in `src/data/mockData.ts`.

### Quick reference

| Action | Command |
|--------|---------|
| Install deps | `npm install` |
| Dev server | `npm run dev` (Vite, port 5173) |
| Lint | `npm run lint` (ESLint) |
| Type check | `npx tsc -b` |
| Build | `npm run build` |

### Notes

- Use `npm run dev -- --host 0.0.0.0` when you need the dev server accessible from outside localhost (e.g. for browser testing in Cloud Agent VMs).
- Tailwind CSS v4 is integrated via the `@tailwindcss/vite` plugin — design tokens live in `src/index.css` (`@theme`).
- No automated test suite exists yet. Verify changes with `npm run lint`, `npx tsc -b`, and manual browser testing.
