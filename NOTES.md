# Notes: my design log

**Live URL (Vercel):** *paste your deployed link here*

## 1. Route and storage choice

- What route did you create for the payment page, and why that name/location?
  - I created the `/premium` route (`app/premium/page.js`) because the existing navigation links in the `Navbar` component were already pre-configured to point directly to `/premium`.
- Where did you store the "this user is premium" flag (`localStorage`, `sessionStorage`, a cookie, something else)?
  - I stored the flag in `localStorage` under the key `'isPremiumUser'`.
- Why that one? What would have broken or felt wrong with the alternatives?
  - `localStorage` preserves data across browser sessions permanently. If I had used `sessionStorage`, the flag would be completely wiped out as soon as the user closed the tab, breaking the project requirement that ads must stay gone even if a user closes the tab and comes back later. Simple state variables would fail even on a basic page refresh.

## 2. Server vs Client Components

- List the components/files you touched. For each, mark it **Server** or **Client**.
  - `app/premium/page.js` — **Client Component**
  - `app/components/AdBanner.js` — **Client Component**
- Which ones were *forced* to be Client Components, and what forced them? (state, event handlers, browser-only APIs like `localStorage`...)
  - `app/premium/page.js` was forced to be a Client Component because it manages form input values via React state (`useState`), listens to submission events (`onSubmit`), and writes directly to a browser-only storage API (`localStorage`).
  - `app/components/AdBanner.js` was forced to be a Client Component because it must interact with the browser's `localStorage` to check if the user is premium, and it relies on client-side lifecycle hooks (`useEffect`) and custom global event listeners (`window.addEventListener`) to dynamically hide the banners without requiring a hard refresh.
- What did you gain by keeping the rest on the server?
  - Keeping components like `Home` (`app/page.js`) on the server ensures that static inventory data maps and updates efficiently on the server side. This approach delivers faster initial page loads, reduces the JavaScript bundle size shipped to the client, and keeps the core application highly performant.

## 3. The first-render problem

- Did you hit a hydration mismatch or a "localStorage is not defined" error? Describe what happened.
  - Yes. Since Next.js pre-renders HTML on the server where the `window` and `localStorage` objects do not exist, attempting to read `localStorage` during the initial rendering pass throws a reference error or triggers a hydration mismatch where the server-generated HTML (rendering ads) conflicts with the client's actual storage state (hiding ads).
- How did you fix it? (e.g. render a known state first, then read storage after the component mounts.)
  - I introduced an `isMounted` state variable initialized to `false`. Inside a `useEffect` hook (which only triggers on the client-side after mounting), I toggle `isMounted` to `true` and safely pull the premium preference status out of `localStorage`.
- How do you know it's actually fixed? (what you checked in the console/UI)
  - I verified the fix by checking the browser dev tools console to confirm that all React hydration mismatch warnings and `localStorage` errors were gone. Additionally, refreshing the web page displays a clean transition without layout shifts or temporary flickering of ad banners.

## 4. How the pieces connect

- Walk through one full flow in 2-3 sentences: user submits the form, then what happens, ending with the ads disappearing and staying gone after a refresh.
  - When the user submits the controlled payment form, the application sets the `'isPremiumUser'` key to `'true'` in `localStorage` and broadcasts a custom `'storage-update'` window event. The `AdBanner` component instantly catches this event via its active listener, sets its internal visibility state to true, and completely unmounts both ad layouts from the DOM tree. Because this flag is permanently persisted in the browser's long-term memory, any subsequent page refreshes or returning visits immediately read the premium key during the client mount phase, ensuring the ads stay gone permanently.

## 5. If I had another hour

- One thing you'd change, add, or clean up, and why.
  - I would integrate a visual "Premium ✓" badge or status indicator directly into the `Navbar` to acknowledge their membership status site-wide. I would also add complete card format/expiration regex validation rules to the input fields to prevent empty or malformed inputs from proceeding.