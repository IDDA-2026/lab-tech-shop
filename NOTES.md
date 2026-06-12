# Notes: my design log

**Live URL (Vercel):** _not deployed from this local environment_

## 1. Route and storage choice

I created `app/premium/page.js`, which maps to `/premium` and matches the navbar link that was already in the app. I store the premium flag as `techcart-premium=true` in `localStorage` because the requirement is browser memory that survives refreshes, closing the tab, and coming back later. `sessionStorage` would forget after the tab closes, and a cookie would be more useful if the server needed to read the value, which this mock payment does not need.

## 2. Server vs Client Components

`app/premium/page.js` is a Client Component because it uses controlled inputs, React state, an `onSubmit` handler, and `localStorage`. `app/components/AdBanner.js` is also a Client Component because it has to read `localStorage` and react when premium status changes. `app/layout.js`, `app/page.js`, `Navbar.js`, and the product data can stay as Server Components, which keeps the mostly static shop UI simple and avoids sending extra JavaScript for it.

## 3. The first-render problem

I avoided reading `localStorage` directly during the server render because the server does not have `window` or browser storage. `AdBanner` starts with a `"checking"` state, renders nothing for that known first state, and schedules the browser storage read after the component mounts. That means the server HTML and the first client render agree, then the browser updates the UI after it knows whether the user is premium.

## 4. How the pieces connect

The user fills out the mock payment form and submits it. The submit handler prevents the normal form post, writes `techcart-premium=true` to `localStorage`, dispatches a same-tab `techcart-premium-change` event, and swaps the form for a confirmation message. `AdBanner` hears that event, rechecks storage, and renders nothing; on refresh it repeats the storage check after mount and keeps the ads gone.

## 5. If I had another hour

I added a small "Restore ads" control so testers can clear the premium flag without opening devtools. With another hour, I would add stronger card-field formatting so the mock form feels closer to a real checkout while still avoiding real payment processing.
