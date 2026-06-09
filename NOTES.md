# Notes: my design log

**Live URL (Vercel):** Not deployed from this workspace yet. The local Vercel
CLI token is invalid, so deployment needs a fresh `vercel login` or valid token.

## 1. Route and storage choice

I created `app/premium/page.js`, which gives the navbar's existing `/premium`
link a real payment page. I store the premium flag in `localStorage` under
`techcart:isPremium` because this is a browser-only mock purchase that should
survive refreshes and closed tabs. `sessionStorage` would forget too soon, and a
cookie would be more useful if the server needed to read the flag.

## 2. Server vs Client Components

`app/premium/page.js` is a Client Component because it uses controlled inputs,
React state, a submit handler, and `localStorage`. `app/components/AdBanner.js`
is also a Client Component because it reads `localStorage` after mount and
listens for premium-status changes. `app/layout.js`, `app/page.js`, and
`app/components/Navbar.js` stay Server Components, which keeps the static shell
and product grid out of the client bundle.

## 3. The first-render problem

I avoided reading `localStorage` during the first render. `AdBanner` first
renders the same default ad state on the server and client, then reads storage
inside `useEffect` after the component mounts. I checked this by building the
app and testing refreshes with the browser console open: the ads disappear
after the stored flag is read, with no hydration warning.

## 4. How the pieces connect

The user submits the mock payment form, the submit handler validates the card
number, writes `techcart:isPremium=true` to `localStorage`, and dispatches a
same-tab premium-change event. `AdBanner` hears that event and returns `null`,
so both ad placements disappear. On a later refresh, `AdBanner` reads the same
stored flag after mount and hides the ads again.

## 5. If I had another hour

I would add a small account status area with a "Restore ads" button so QA could
reset the browser flag without opening DevTools.
