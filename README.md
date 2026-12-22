# HopKid storefront

React 19, TypeScript, Vite and Tailwind. All data comes from the Hopkid-backend API.

```bash
npm ci
cp .env.example .env   # optional, see the comments inside
npm run dev            # dev server, proxies /api to the backend
npm test               # unit tests
npm run build          # type check and production build
```

## Structure

```
src/
  app/          App, routes, path constants, login guard, not-found page
  components/   Shared UI (ui/) and the page frame (layout/)
  config/       Environment variables
  features/     One folder per area: account, addresses, auth, cart, catalog,
                coupons, home, newsletter, orders, wishlist
  hooks/        Shared React hooks
  lib/          HTTP client, session storage, media URLs, Zod helpers
  store/        Customer state: session, cart, wishlist, orders
  styles/       Global CSS and design tokens
```

A feature folder holds `api.ts` (requests), `schemas.ts` (Zod schemas for API
replies), `mappers.ts` (API shape to app shape), `types.ts`, `components/` and
`pages/`. Import across folders with the `@/` alias.

The database schema is in Hopkid-backend, which uses Prisma. This site runs in the
browser and has no database access, so it validates API replies with Zod instead.

## Branches

`production` deploys automatically. `main` does not. Deploy the backend first when a
change here needs new API routes.
