# Notes: my design log

**Live URL (Vercel):** https://lab-tech-shop-chi.vercel.app

## 1. Route and storage choice

- **Route:** `/premium` at `app/premium/page.js`. The navbar already linked there, and the name matches the product ("Go Premium") without implying real payment processing.
- **Storage:** `localStorage`, key `techcart-premium`, value as JSON: `{ premium: true, plan: "monthly" | "lifetime" }`.
- **Why `localStorage`?** The requirement is that premium survives a refresh *and* closing the tab. `sessionStorage` forgets when the tab closes, so it would fail that test. Cookies would work too, but add encoding/parsing overhead we don't need for a client-only flag with no server.
- **Why JSON instead of a plain `"true"` string?** Leaves room for the monthly/lifetime plan picker without changing the storage shape later.

## 2. Server vs Client Components

| File | Type | Why |
|---|---|---|
| `app/page.js` | Server | Static product grid, no browser APIs |
| `app/layout.js` | Server | Metadata, fonts, shell |
| `app/premium/page.js` | Client | Form state, submit handler, reads premium status |
| `app/premium/components/*` | Server (presentational) | Rendered inside client parent; no hooks needed |
| `app/components/AdBanner.js` | Client | Must read premium flag to hide ads |
| `app/components/Navbar.js` | Client | `usePathname` for active link + premium badge |
| `app/lib/premium.js` | Shared module | Storage helpers (browser-only at runtime) |
| `app/lib/usePremiumStatus.js` | Client hook | `useSyncExternalStore` for reactive premium state |

**Forced client:** anything touching `localStorage`, form state, or `usePathname`. The premium page *had* to be a Client Component for controlled inputs.

**Kept on server:** the shop homepage stays a Server Component — no extra JS bundle for listing products, and it renders fully on the server.

## 3. The first-render problem

- **What happened:** Early on, `AdBanner` read `localStorage` during render. The server always renders ads; the client might not — classic hydration mismatch. I also hit React 19 warnings about calling `setState` inside `useEffect` when syncing premium status on mount, and an infinite loop when `getSnapshot` returned a new object every call.
- **Fix:** `useSyncExternalStore` via `usePremiumStatus()`. The snapshot is the raw `localStorage` string (stable primitive), parsed with `useMemo` only when the string changes. Server snapshot is always `null` (not premium), so server HTML matches the initial client render. After hydration, the hook reads the real value and components update.
- **Verified:** No hydration warnings in the console on `/` or `/premium`. Pay → ads disappear immediately. Hard refresh → ads still gone. "Restore ads" → ads return without errors.

## 4. How the pieces connect

User fills the payment form on `/premium` and submits. `validatePaymentForm` runs; on success, `setPremiumStatus(plan)` writes JSON to `localStorage` and dispatches a `techcart-premium-change` event. `usePremiumStatus` in `AdBanner`, `Navbar`, and the premium page all react — ads unmount, the success screen shows, and the navbar badge appears. On refresh, `getPremiumSnapshot` reads the same key, so ads stay hidden with no extra round-trip.

## 5. If I had another hour

Extract a small `PremiumProvider` context so `Navbar`, `AdBanner`, and the premium page don't each subscribe separately — one store, cleaner mental model. I'd also add basic card-number formatting (groups of 4 digits) since the validation already strips spaces.
