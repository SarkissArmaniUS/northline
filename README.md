# Northline

A full-stack e-commerce store for a fictional footwear brand, built as a portfolio project. It covers the whole path from catalog to paid order: product pages, cart, Stripe Checkout, a verified webhook, customer accounts, and a role-protected admin panel.

**Live demo:** <https://northline-store-ai.vercel.app>
**Payments run in Stripe test mode.** Use card `4242 4242 4242 4242`, any future expiry date and any CVC. No real money is charged.

<p align="center">
  <a href="public/northline_screenshots/screenshot_1.jpg"><img src="public/northline_screenshots/screenshot_1.jpg" width="640" alt="Northline home page"></a>
</p>

> Northline is a fictional brand. It has no connection to any real company, and the product images are illustrative.

## Screenshots

Click a thumbnail for the full-size image. The flow goes from the catalog to a paid order, then to the admin panel.

### Storefront

<table>
  <tr>
    <td align="center" width="33%"><a href="public/northline_screenshots/screenshot_2.jpg"><img src="public/northline_screenshots/screenshot_2.jpg" width="260" alt="Running collection with filters"></a><br><sub>Running collection with filters</sub></td>
    <td align="center" width="33%"><a href="public/northline_screenshots/screenshot_3.jpg"><img src="public/northline_screenshots/screenshot_3.jpg" width="260" alt="Cart"></a><br><sub>Cart</sub></td>
    <td align="center" width="33%"><a href="public/northline_screenshots/screenshot_4.jpg"><img src="public/northline_screenshots/screenshot_4.jpg" width="260" alt="Stripe Checkout (test mode)"></a><br><sub>Stripe Checkout (test mode)</sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="public/northline_screenshots/screenshot_5.jpg"><img src="public/northline_screenshots/screenshot_5.jpg" width="260" alt="Order confirmation"></a><br><sub>Order confirmation</sub></td>
  </tr>
</table>

### Admin panel

<table>
  <tr>
    <td align="center" width="33%"><a href="public/northline_screenshots/admin/admin_screenshot_1.jpg"><img src="public/northline_screenshots/admin/admin_screenshot_1.jpg" width="260" alt="Dashboard"></a><br><sub>Dashboard</sub></td>
    <td align="center" width="33%"><a href="public/northline_screenshots/admin/admin_screenshot_2.jpg"><img src="public/northline_screenshots/admin/admin_screenshot_2.jpg" width="260" alt="Orders"></a><br><sub>Orders</sub></td>
    <td align="center" width="33%"><a href="public/northline_screenshots/admin/admin_screenshot_3.jpg"><img src="public/northline_screenshots/admin/admin_screenshot_3.jpg" width="260" alt="Products"></a><br><sub>Products</sub></td>
  </tr>
</table>

## Features

**Storefront**
- Home page with an animated topographic route map (SVG and Framer Motion; it respects the reduced-motion setting)
- Shop and collection pages with filters on the left: color, size, price range, in-stock, and sorting. Collection pages stay static and filter in the browser
- Product pages with a photo mosaic and full-screen gallery, color swatches, size selection, stock awareness and ISR
- Paid extras per shoe (waterproof membrane, reflective trim, comfort insoles, ice grip outsole) shown in a "Complete the route" strip with arrows. Prices are set on the server
- Gear and care items (spray, socks, laces, gaiters) in their own section of the shop, kept apart from the shoe grid
- Hover on a card swaps to the second photo
- Cart stored in `localStorage`, validated with Zod when read back
- Responsive layout with a mobile menu, loading skeletons and branded 404 / error pages
- SEO at the markup level: per-page metadata, OpenGraph image, canonical URLs, JSON-LD `Product` schema, `sitemap.xml` and `robots.txt`
- Four languages: English at `/`, French at `/fr`, German at `/de` and Italian at `/it` (see below), with `hreflang` alternates and a language switcher

**Checkout and payments**
- Stripe Checkout (hosted page), guest checkout and signed-in checkout
- Server-side pricing and a verified, idempotent webhook (details below)

**Accounts**
- Email and password sign-up and sign-in with Better Auth
- Order history for signed-in customers

**Admin panel** (`/admin`, role-protected)
- Overview with revenue and order counts
- Orders table with status filter, "mark shipped" and cancel for unpaid orders; extras and sizes are listed per item
- Product management: create, edit (including photos, hover image and color families), enable / disable, delete

## Tech stack

| Area | Choice |
|---|---|
| Framework | Next.js (App Router), React, TypeScript |
| Styling | Tailwind CSS, Framer Motion |
| Database | MongoDB Atlas with Mongoose |
| Auth | Better Auth (email and password) with the MongoDB adapter |
| Payments | Stripe Checkout and webhooks |
| Validation | Zod |
| Tests | Vitest |
| Hosting | Vercel |

## Architecture

The app is one Next.js project. Route handlers and pages stay thin and call services in `server/modules`.

```mermaid
flowchart LR
    Browser --> Next["Next.js app (Vercel)"]
    Next --> Services["server/modules: products, orders, payments"]
    Services --> Mongo[("MongoDB Atlas")]
    Next -->|create Checkout Session| Stripe
    Stripe -->|signed webhook| Next
```

```
app/                  routes, pages, route handlers (thin)
  [lang]/(shop)/      storefront, cart, account, login (en | fr | de | it)
  [lang]/(admin)/admin/  admin panel (English only)
  api/                checkout, Stripe webhook, auth
components/           UI (shop, cart, auth)
i18n/                 locales, dictionaries (en, fr, de, it), locale-aware Link, helpers
proxy.ts              serves English at "/" by rewriting to /en, keeps /fr, /de and /it as is
server/
  lib/                db connection, auth, Stripe client, rate limiter, role guard
  modules/
    products/         model, schema, service, admin operations
    orders/           model, service, status transitions
    payments/         checkout session, webhook handler
tests/                unit tests
scripts/              seed data, make-admin
```

## Languages

English is served from `/`, French from `/fr`, German from `/de` and Italian from `/it`. Every page lives under `app/[lang]`; `proxy.ts` rewrites unprefixed URLs to the English routes and redirects `/en/...` back to the canonical unprefixed URL.

- Dictionaries are typed TypeScript objects (`i18n/dictionaries`), so a missing French key is a compile error. A unit test also checks that both languages use the same placeholders.
- Server components read the locale from the `[lang]` root param (`next/root-params`); client components use a small provider.
- Each page declares its canonical URL and `hreflang` alternates, and `sitemap.xml` lists every page in both languages.
- Stripe Checkout opens in the customer's language and returns to the matching success or cart page.
- Seeded product descriptions are translated in code (`product-copy.ts`); products added in the admin panel fall back to the English text. The admin panel itself stays in English.

Adding a language means one new dictionary, one new collections file, product descriptions and an entry in `LOCALES`.

## How a payment works

```mermaid
sequenceDiagram
    participant B as Browser
    participant S as Server
    participant DB as MongoDB
    participant ST as Stripe
    B->>S: POST /api/checkout (sku + qty only)
    S->>DB: read prices, reserve stock, create order (pending)
    S->>ST: create Checkout Session
    ST-->>B: redirect to hosted payment page
    ST->>S: webhook checkout.session.completed
    S->>S: verify signature, check amount and currency
    S->>DB: pending -> paid (conditional update)
    B->>S: return to success page
```

Decisions behind it:

- **The client never sends prices.** The browser sends only `sku` and quantity. The server reads names and prices from the database and calculates the total. Prices are stored as integer cents.
- **Stock is reserved atomically.** Reserving stock and creating the pending order happen in one MongoDB transaction, with a conditional `stock >= qty` update. If the Stripe session cannot be created, or it expires, the order is cancelled and the stock is returned.
- **Only the webhook marks an order as paid.** The success page does not claim payment. The webhook verifies Stripe's signature on the raw body, checks that the amount and currency match the order, and only then updates the order.
- **The webhook is idempotent.** The transition `pending -> paid` is a conditional update, so a replayed event changes nothing. This was checked by replaying a real event with `stripe events resend`.
- **Order statuses are an explicit state machine** (`pending`, `paid`, `shipped`, `cancelled`, `refunded`). Money-related statuses are changed only by Stripe events. An admin can only ship a paid order or cancel an unpaid one.

## Security

- Stripe webhook signature verification; secrets only in environment variables
- Zod validation on API input and on query parameters
- Role checks on the server (admin layout, every admin page and every server action), not only in the UI
- The `role` field cannot be set by a user at sign-up
- Open-redirect protection for the `next` parameter on the login page
- Rate limiting on `/api/checkout` (counter in MongoDB with a TTL index)
- Security headers: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`
- JSON-LD output is escaped to avoid breaking out of the script tag

## Testing

```bash
npm test
```

Unit tests cover the order status transitions, `markOrderPaid` (amount and currency mismatch, idempotency, payment for a cancelled order), the webhook event handler, redirect sanitizing, and product form validation. Database calls are mocked. CI runs lint, type checks and tests on every pull request.

Payments and webhooks were also verified end to end with the Stripe CLI and with real test-mode payments on the deployed site.

## Running locally

Requirements: Node.js, a MongoDB Atlas cluster (a replica set is needed for transactions), a Stripe account in test mode.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run seed                 # sample products (this wipes existing products)
npm run set-images           # link photos from public/products to the products
npm run dev
```

Environment variables:

| Variable | Purpose |
|---|---|
| `MONGODB_URI` | Atlas connection string, **including the database name** |
| `BETTER_AUTH_SECRET` | Random secret for sessions (`openssl rand -base64 32`) |
| `STRIPE_SECRET_KEY` | Stripe test secret key (`sk_test_...`) |
| `STRIPE_WEBHOOK_SECRET` | Signing secret of the webhook endpoint (`whsec_...`) |
| `NEXT_PUBLIC_APP_URL` | Public URL of the site, no trailing slash |

To receive webhooks locally, run the Stripe CLI in a second terminal and copy the printed `whsec_...` into `.env.local`:

```bash
npm run stripe:listen
```

To create an admin, register on the site first, then run:

```bash
npm run make-admin -- you@example.com
```

Sign out and back in so the new role is picked up.

| Script | What it does |
|---|---|
| `npm run dev` / `build` / `start` | Next.js |
| `npm run lint` | ESLint |
| `npm run typecheck` | Route types and `tsc` |
| `npm test` | Vitest |
| `npm run test:e2e` | Playwright end-to-end tests |
| `npm run seed` | Reset products to sample data |
| `npm run set-images` | Point products at the photos in `public/products` |
| `npm run seed:demo` | Add sample orders so the admin panel is not empty |
| `npm run seed:clear` | Remove only the sample orders |
| `npm run make-admin -- <email>` | Grant the admin role |
| `npm run stripe:listen` | Forward Stripe events to localhost |

## E2E tests

Run the Playwright suite with:

```bash
npm run test:e2e
```

Tests run against a separate database configured via `MONGODB_URI_TEST` (the database name must include `test` so development or production data is never wiped). The suite covers 14 tests by default, or 16 tests when a valid `STRIPE_SECRET_KEY` (`sk_test_...`) is provided.

## Images and assets

All product photos are AI-generated illustrations. The brand is fictional, and this README says so.

### Product photos
- Each shoe has up to four views: a 3/4 hero shot, front, rear and a close-up of the laces or material. The accessories have one photo each.
- To keep the same item in every view, the first image was given to the model as a reference together with a short text such as "the same shoe from the rear".
- Files live in `public/products/` and follow one naming rule: `<slug>.jpg` (main photo), `<slug>-2.jpg`, `<slug>-3.jpg`, and so on, up to 8 per product. Gaps are fine.
- `npm run set-images` scans that folder and writes the paths into the database. The first file becomes the main photo, and `--hover` shows the second photo when a card is hovered.
- `npm run seed` attaches the photos by itself, so a fresh database already shows them.

### Collection backgrounds
- Hero backgrounds live in `public/collections/<category>.jpg`. A category without a file falls back to the default hero.

### Good to know
- Next.js caches optimized images by URL. If you replace a file under the same name, delete `.next`, restart the dev server and hard-refresh the browser.
- Keep source images light (about 1400-1800 px on the long side, JPEG, under 250 KB). Next.js resizes them for each screen.

### README screenshots
- Pages were captured with the browser's full-page screenshot, which produces PDFs. The embedded image was extracted from each PDF (`pdfimages`), resized to 1800 px wide and saved as JPEG.
- Files are named `screenshot_1.jpg` ... in the order of the user flow: home, collection, cart, payment, confirmation. Admin pages are in `public/northline_screenshots/admin/` as `admin_screenshot_1.jpg` ... and sit in a collapsed `<details>` block, so the page stays short.
- The README shows them as a row of 260 px thumbnails, each linking to the full image. The source PDFs are git-ignored.

## Sample data

| Command | What it does |
| --- | --- |
| `npm run seed` | Replaces all products with the catalog (12 shoes with colors and paid extras, 4 accessories). Orders and users are not touched. |
| `npm run set-images` | Links the files from `public/products/` to the products in the database. |
| `npm run seed:demo` | Adds 19 sample orders (shipped, paid, pending, cancelled, refunded) from fictional customers on `@example.com`, spread over the last 4 weeks, so the admin panel is not empty. |
| `npm run seed:clear` | Removes only the sample orders. |

Notes:
- Sample orders are recognised by a `demo_` prefix in their session id, so real orders are never touched. They do not change stock.
- Running `seed:demo` again replaces the earlier sample orders instead of piling up new ones.
- The data is generated from a fixed seed, so it looks the same on every run.
- The demo scripts refuse to run when `NODE_ENV=production` or when the database name does not contain `dev` or `test` (override with `FORCE=1`).
- Run `npm run seed` first, because sample orders are built from the products in the database.
- If the demo and the production site share one database, run `npm run seed:clear` before real sales.

## How I used AI

I built this project with Claude as a pair-programming assistant, and I treated its output as a draft to review, not as finished code.

- **Where I let it generate:** UI scaffolding, boilerplate, form markup, test drafts.
- **Where I reviewed carefully:** payment flow, webhook, stock reservation, authentication and authorization, and database schemas. Anything touching money or access was read line by line and exercised before merging.
- **How I verified:** TypeScript and ESLint, unit and E2E tests, `next build` before every merge, real test-mode payments, Stripe CLI event replays, and checking the resulting documents directly in MongoDB.

Examples where checking mattered:

- A generated Stripe call used `payment_method_types`, which the current API no longer accepts. TypeScript flagged it and I switched to the documented replacement.
- A page placed under `app/api` returned 404 after payment. A manual end-to-end test caught it.
- Service code pasted into a model file caused duplicate declarations. The type checker caught it, and I separated the files.

## Known limitations

- Product images are static files in `public/products`. The admin form accepts an image path but does not upload files; real uploads would need external storage such as Vercel Blob or Cloudinary.
- Development and production currently share one database.
- Refunds are not automated. If a payment arrives for an already cancelled order, the app logs it for a manual refund.
- No Content-Security-Policy yet, and rate limiting covers checkout only. Auth endpoints rely on Better Auth defaults.
- Shipping, taxes and email notifications are out of scope. Stripe is in test mode.
- French pages show prices in US dollars (formatted for French readers). Error messages returned by the API, such as an out-of-stock notice, are still in English.