# SnapCart

**SnapCart** is a storefront-style web app for ordering everyday products through **WhatsApp** instead of a traditional checkout. Visitors browse a localized catalog (categories, featured items, product cards), then tap **Order on WhatsApp** to open a pre-filled chat with your business number. The experience is optimized for speed: light/dark theme, Arabic/English-style routing via locales, and SEO-friendly pages.

This project was **bootstrapped with `create-crdn-app`** (Creiden’s Next.js starter), then customized for SnapCart’s catalog and WhatsApp flows.

## What you can do in the app

- Browse products by category on the **Products** page (static catalog from JSON; images from Unsplash with fallbacks).
- Jump from the landing page (**featured products**, sections, testimonials) to the full catalog.
- **Order via WhatsApp** using links built from product data (optional `NEXT_PUBLIC_APP_URL` adds a deep link back to the product on the site).
- Switch **light/dark** theme (persisted with Zustand).
- Use **English** routes under a locale prefix (e.g. `/en`), powered by **next-intl**.

## Tech stack

| Area | Technologies |
|------|----------------|
| Framework | **Next.js 16** (App Router), **React 19**, **TypeScript** |
| Styling | **Tailwind CSS 4**, **tw-animate-css**, **class-variance-authority**, **tailwind-merge**, **clsx** |
| UI | **Radix UI** (dialog, slot), **Lucide React**, **shadcn**-style patterns |
| i18n | **next-intl** (locales, `Link`, routing) |
| State | **Zustand** (theme, cart store slices), **TanStack React Query** |
| Forms / validation | **React Hook Form**, **Zod**, **@hookform/resolvers** |
| HTTP | Native **`fetch`** API client with optional **Next.js Data Cache** (`cache`, `next.revalidate`, `next.tags`) |
| Cookies | **cookies-next**, **next-client-cookies** |
| Compiler | **babel-plugin-react-compiler** (React Compiler) |
| Quality | **ESLint** (eslint-config-next), **Prettier** |
| Tests | **Jest**, **Testing Library**, **jsdom** |

## Prerequisites

- **Node.js 18+**
- **npm**, **pnpm**, or **yarn**

## Quick start

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Environment**  
   Copy `.env.example` to `.env.local` and set values as needed:

   ```bash
   cp .env.example .env.local
   ```

   - `NEXT_PUBLIC_API_URL` — backend base URL when you connect a real API.
   - `NEXT_PUBLIC_APP_URL` — public site URL for SEO and WhatsApp product links (optional in dev).

3. **Run the dev server**

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000). You should be redirected to a locale route such as `/en`. Visit **`/en/products`** for the catalog.

## Creating another app from the same starter

To spin up a **new** project with the same Creiden foundation:

```bash
npx create-crdn-app my-app
```

Then follow that template’s README for structure, auth scaffold, and docs.

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | ESLint with auto-fix |
| `npm run format` | Format with Prettier |
| `npm run format:check` | Check Prettier formatting |
| `npm test` | Run Jest tests |
| `npm run test:watch` | Jest watch mode |
| `npm run test:coverage` | Jest with coverage |

## Learn more

- **Starter:** **`create-crdn-app`** — Creiden Next.js starter this repo was based on (`npx create-crdn-app my-app`).
- **Next.js:** [nextjs.org/docs](https://nextjs.org/docs)
