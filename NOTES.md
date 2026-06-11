# Notes: my design log

**Live URL (Vercel):** https://lab-tech-shop-lilac.vercel.app/

## 1. Route and storage choice

- **Route:** I created `app/premium/page.js` because Next.js App Router uses folder-based routing, and the prompt instructed to make the `/premium` page exist.
- **Storage:** I used `localStorage` to store the `premium` flag (`localStorage.setItem('premium', 'true')`).
- **Reason:** `localStorage` persists data even when the tab or browser is closed, fulfilling the requirement that the ads must "stay gone" after a refresh or return visit. `sessionStorage` would lose the data upon closing the tab, and cookies are better suited for server-side state but are overkill for a simple client-side flag here.

## 2. Server vs Client Components

- **Client Components:** `app/premium/page.js`, `app/components/AdBanner.js`, `app/components/Navbar.js`.
- **Reason for Client:** 
  - The `page.js` has a form with controlled inputs (`useState`) and an event handler (`onSubmit`).
  - `AdBanner.js` needs to access `window.localStorage` which is only available in the browser. It also uses `useState` and `useEffect`.
  - `Navbar.js` uses `usePathname` (a client hook) to highlight the active link, and `localStorage` to show the "Premium" badge.
- **Server Components:** `app/layout.js`, `app/page.js` (assuming the rest remain server components).
- **Advantage of Server Components:** Better initial load performance, smaller JavaScript bundles sent to the client, and improved SEO since the HTML is generated on the server.

## 3. The first-render problem

- **Hydration Mismatch:** If a Client Component checks `localStorage` during the initial server render, it will fail because `window` is not defined on the server. Even if it checks it on the client's first render, returning different JSX (ads hidden) than what the server returned (ads shown) causes a hydration mismatch error in React.
- **The Fix:** I initialized `mounted` as `false`. On the first render, it assumes a default state (rendering the ads, just like the server). Then inside a `useEffect` (which only runs on the client after mount), I check `localStorage` and set `mounted` to `true`. Once mounted, if the user is premium, the component re-renders and hides the ads (`return null;`).
- **Verification:** I confirmed no errors appear in the browser console during a hard refresh, and the ads successfully disappear when the flag is true.

## 4. How the pieces connect

When the user goes to `/premium` and submits the payment form, `localStorage.setItem('premium', 'true')` is called, and a custom `premium-updated` event is dispatched. The `AdBanner` and `Navbar` components are listening to this event (and `storage` events) via `useEffect`, so they immediately re-render. The `AdBanner` hides the ads, and the `Navbar` shows a Premium badge, with both persisting after a refresh because they re-read `localStorage` on mount.

## 5. If I had another hour

- I would implement proper form validation using a library like `zod` or `react-hook-form` to ensure valid email formats and robust credit card checking.
- I would add a slick CSS animation for the form transition to the "success" message.
