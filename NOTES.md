Live URL: PLACEHOLDER - deploy to Vercel and paste URL here

Design notes

- Route & storage: I added a client route at `/premium` (`app/premium/page.js`). I used `localStorage` to persist the "premium" flag because it survives refreshes and browser restarts (unlike `sessionStorage`).
- Components (Server vs Client):
  - `app/components/AdBanner.js` remains a Server Component that only renders the ad markup.
  - `app/components/AdClient.js` is a Client Component (`'use client'`) that reads `localStorage` and decides whether to render `AdBanner`.
  - `app/premium/page.js` is a Client Component because it contains a controlled payment form and writes to `localStorage`.
  - `app/layout.js` is a Server Component that embeds the client `AdClient`.
- First-render problem: `AdClient` avoids hydration mismatches by rendering nothing until it reads `localStorage` on mount (`isPremium === null` initial state). This ensures the server render and the client initial render don't disagree about ad visibility.
- How the UI updates in-tab: `app/premium/page.js` dispatches a `premiumChanged` event after setting `localStorage`. `AdClient` listens for that event to update immediately without needing a full reload.
- One thing I'd add with more time: add a small "Restore ads" control and a visible "Premium ✓" badge in the navbar; also add minimal client-side form validation and nicer UX for the mock payment flow.

Steps to deploy (manual)

1. Create a GitHub repo and push this project.
2. Go to https://vercel.com and import the repo (sign in with GitHub). Vercel will detect Next.js and auto-configure the build.
3. Deploy. After the build completes, paste the live URL above.
# Notes: my design log

**Live URL (Vercel):** _paste your deployed link here_

> Fill in each section as you build. Keep it short and honest. We grade the
> reasoning, not the word count. Delete these quote lines as you go.

## 1. Route and storage choice

- What route did you create for the payment page, and why that name/location?
- Where did you store the "this user is premium" flag (`localStorage`,
  `sessionStorage`, a cookie, something else)?
- Why that one? What would have broken or felt wrong with the alternatives?

## 2. Server vs Client Components

- List the components/files you touched. For each, mark it **Server** or
  **Client**.
- Which ones were *forced* to be Client Components, and what forced them?
  (state, event handlers, browser-only APIs like `localStorage`...)
- What did you gain by keeping the rest on the server?

## 3. The first-render problem

- Did you hit a hydration mismatch or a "localStorage is not defined" error?
  Describe what happened.
- How did you fix it? (e.g. render a known state first, then read storage after
  the component mounts.)
- How do you know it's actually fixed? (what you checked in the console/UI)

## 4. How the pieces connect

- Walk through one full flow in 2-3 sentences: user submits the form, then what
  happens, ending with the ads disappearing and staying gone after a refresh.

## 5. If I had another hour

- One thing you'd change, add, or clean up, and why.
