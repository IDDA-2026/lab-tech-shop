# Notes: my design log

**Live URL (Vercel):** https://lab-tech-shop-eight.vercel.app

## 1. Route and storage choice

- created /premium page route because it matches what navbar expects and is simple to find.
- stored premium flag in localStorage.
- chose localStorage because it stays there when you close the browser or refresh. sessionStorage would forget as soon as the tab closes, and cookies are too complex for a frontend mock since there is no backend server to read them.

## 2. Server vs Client Components

- files touched: app/premium/page.js, app/components/AdBanner.js, app/components/Navbar.js.
- all of these had to be client components ('use client').
- page.js has interactive form and plan state. AdBanner and Navbar need to read localStorage and listen to window events to sync premium state immediately without reloading.
- keeping other pages like the main landing page and product list as server components is great because they load fast, don't ship extra js to browser, and render plain static data.

## 3. The first-render problem

- yes, at first i got a hydration warning because server doesn't have localStorage so it renders the ads but then the browser sees the premium flag and tries to hide them.
- fixed it by rendering standard state first (showing ads by default) and then reading localStorage inside a useEffect hook to update state only after component mounts.
- checked the console in devtools and there are no warnings or errors now.

## 4. How the pieces connect

- user fills out card form on /premium and clicks pay. it validates inputs, saves isPremium to localStorage, and fires a custom premium-change window event.
- AdBanner and Navbar are listening to that event, so they immediately update their state and hide ads or show the badge.
- when you refresh, they just read the localStorage flag on mount so ads stay hidden.

## 5. If I had another hour

- add a cancel subscription option that works immediately.
- check card number using luhn algorithm to make sure it is a real card pattern before saving it.
