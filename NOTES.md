# Notes: TechCart Premium - Design Log

**Live URL (Vercel):** https://lab-tech-shop-six.vercel.app

## 1. Route and storage choice

**Route:** `/app/premium/page.js`

**Storage:** `localStorage` with key `isPremium` (string value: `'true'` or `'false'`)

**Why `localStorage` and not alternatives?**
- `sessionStorage` clears when the tab closes; users expected premium status to survive across sessions
- Cookies would work but are HTTP-first (unnecessary overhead)
- `localStorage` is simple, native, and persists exactly as long as needed (forever, unless user clears browser data)
- For a real app, this would sync to a backend user record; here, `localStorage` is sufficient for the prototype

## 2. Server vs Client Components

| Component | Type | Reason |
|-----------|------|--------|
| `layout.js` | **Server** | Static layout, no state |
| `page.js` (home) | **Server** | Static product list |
| `Navbar.js` | **Server** | Static navigation |
| `AdBanner.js` | **Client** | Must read `localStorage` to check premium status; `window.localStorage` doesn't exist on the server |
| `premium/page.js` | **Client** | Manages form state and calls `setPremium()` |
| `usePremium.js` hook | **Client** | Encapsulates `localStorage` access |

**What we gained by keeping most components on the server:** Better performance, simpler code, no hydration risks. Only the two components that *must* interact with browser state became Client Components.

## 3. The first-render problem

**The problem I hit:** If `AdBanner` immediately read `localStorage` without checking hydration, the server would render with ads (storage doesn't exist server-side) but the browser would hide them (storage says premium). React detects mismatch → hydration error.

**How I fixed it:**
1. In `usePremium` hook, I initialize state to `false` and `isLoaded` to `false`
2. `useEffect` runs *only in the browser, after hydration* to read storage and set `isLoaded = true`
3. In `AdBanner`, while `!isLoaded`, return a neutral placeholder (`<div className="h-0" />`)
4. Server and browser agree on the first render → no mismatch

**Verification:** I opened DevTools Console and confirmed no hydration warnings. I also reloaded after payment and confirmed ads stayed hidden (premium flag persisted).

## 4. How the pieces connect

User fills the form on `/premium` and clicks "Complete Payment" → form validation passes → 1-second delay (simulates API) → `setPremium(true)` writes `'true'` to `localStorage` → success screen appears → `AdBanner` re-renders, reads `isPremium = true`, hides both ads → user refreshes page or returns later → `AdBanner` reads `localStorage` again, still sees `isPremium = 'true'`, ads stay hidden ✅

## 5. If I had another hour

I'd add a **"Cancel Premium" button** (or link) that clears the flag and brings the ads back. This would let users test that the whole cycle works in reverse, and would provide a nice escape hatch if they change their mind. It would also be a cleaner way to verify that the storage is actually being read and acted upon.
