# Blond

An English website for Blond, a women's salon in Albania owned by Silvana Llane.

## Current status

The Next.js application runs locally, with Home, Our People, Products, and Visit pages. Booking currently links to Instagram enquiries. A configured booking provider can replace that enquiry action later. The original HTML design remains in `prototype/` as a reference.

Sanity content editing, real staff/product information, booking-provider setup, GitHub CI/CD, and production deployment are still pending. No business accounts or paid subscriptions have been created. The site has preview labels and noindex metadata until it is ready to launch.

## Run locally

Use Node.js 24 (installed through Homebrew, with npm included).

```bash
cd /Users/anikin/Desktop/SallonBlond
npm run dev
```

Open http://127.0.0.1:3000 in your own browser. The development server listens only on your computer. To stop a server started in your terminal, press Ctrl+C. Changes to source files appear during development without a manual build.

Dependencies are already installed in this checkout. On a fresh checkout, use `npm ci` before starting. This restores the exact dependency versions recorded in `package-lock.json`. No `.venv` or global Next.js installation is needed.

## Commands explained

| Command | Purpose |
| --- | --- |
| `npm install package-name` | Add a library to this project's `node_modules` and update its dependency files |
| `npm ci` | Recreate the exact installed dependencies from the lockfile |
| `npm run dev` | Start the local development server |
| `npm run build` | Compile the production application and check its types |
| `npm start` | Run the production build locally, after building |
| `npm run lint` | Check source for coding and accessibility rule violations |
| `npm run typecheck` | Check TypeScript without emitting application code |
| `npm test` | Test booking configuration and fallback behavior |
| `npm run check:local` | Check local page responses; requires the development server on port 3000 |

Stop the dev server before starting the production server on the same port. After a fresh checkout, build before running standalone type checks so Next.js has generated its types.

## Where things live

```text
src/
  app/
    layout.tsx          Shared header, footer, and metadata
    page.tsx            Home page (/)
    about/page.tsx      Owner introduction (/about)
    products/page.tsx   Product selection, pending confirmed brands (/products)
    book/page.tsx       Appointment enquiry or provider link (/book)
    globals.css         Responsive styling
  components/           Reusable interface elements
  lib/
    salon.ts            User-confirmed salon information
    booking.ts          Booking-link validation and Instagram fallback
    booking.test.ts     Booking configuration tests
scripts/check-local.mjs  Terminal-only HTTP checks; no browser automation
prototype/              Original standalone visual draft
ARCHITECTURE.md          Long-term architecture and diagrams
```

Next.js maps each `page.tsx` file to a URL. Most components render on the server; navigation uses a small client component to highlight the current page. The Visit page reads the booking setting on the server. There is no custom appointment database or admin login in this version.

## Configure booking later

Copy `.env.example` to `.env.local` and set `BOOKING_URL` to the salon's actual HTTPS booking page. Restart the local server after changing configuration. No provider has been selected or linked yet. Empty, malformed, non-HTTPS, or credential-containing URLs retain the Instagram enquiry flow. A valid HTTPS URL must still be manually checked to ensure it points to Blond's correct business listing.

`.env.local` is configuration, not a virtual environment, and is excluded from version control. The final booking destination necessarily becomes a public link; never put secrets into it. The site does not claim an Instagram enquiry is a confirmed appointment.

## Verification and known limitations

Verified on 8 October 2026: production build, TypeScript checks, ESLint, three booking tests, and HTTP responses for all four pages plus the custom 404. Browser rendering and interaction checks have not been performed; the user prefers to open the site manually and declined browser-control tooling.

The initial install selected TypeScript 7, which exceeded the lint parser's supported range. TypeScript is now pinned to compatible 6.0.2. ESLint 9 is retained because the current Next.js React/accessibility plugins do not yet declare support for ESLint 10; npm marks ESLint 9 deprecated.

`npm audit --omit=dev` reported zero advisories. The full audit reports five high-severity entries from one development-only `braces` stack-exhaustion advisory propagated through the Next.js lint dependency chain (GHSA-vfj7-8cjw-p6xm). npm's proposed fix would downgrade the Next.js lint configuration to version 14; it was not applied. Track upstream fixes before public launch. This audit result is a point-in-time check, not a security guarantee.

## Tooling sources

Node.js and npm came through the existing Homebrew installation. Next.js, React, TypeScript, and ESLint dependencies came from the npm registry and are pinned in `package.json` and `package-lock.json`. Browser-control integration is optional and is not a website dependency. This stage used terminal checks only after the browser-tool request was declined.
