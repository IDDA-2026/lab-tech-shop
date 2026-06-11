# Notes: my design log

**Live URL (Vercel):** _paste your deployed link here_

*Live URL:* lab-tech-shop-iota.vercel.app

> Fill in each section as you build. Keep it short and honest. We grade the
> reasoning, not the word count. Delete these quote lines as you go.

## 1. Route and storage choice

- What route did you create for the payment page, and why that name/location?

-- *ANSWER*: Payment page is created in app/premium/page.js. Because it will make it easier for React to reach this page through just /premium. And a separate section(folder and files) for premium feature seems good for separation of concerns.

- Where did you store the "this user is premium" flag (`localStorage`,
  `sessionStorage`, a cookie, something else)?

-- *ANSWER*: I used localStorage for persistance.

- Why that one? What would have broken or felt wrong with the alternatives?

-- *ANSWER*:  Since we need to keep the premium status even after page reload. And, sessionStorage refreshes with every reload.

## 2. Server vs Client Components

- List the components/files you touched. For each, mark it **Server** or
  **Client**.
- Which ones were *forced* to be Client Components, and what forced them?
  (state, event handlers, browser-only APIs like `localStorage`...)

-- *ANSWER*: Since we need to used states for form submission, the premium page (premium/page.js) is a Client Component. And i made AdBanner.js also a Client Component since i wanted to control what it returns depending on the premium status (on localStorage).

- What did you gain by keeping the rest on the server?
The rest of the files (like page.js) does not require external API's or hooks, and thats why its better to keep them as server components. And it also effects their performance/speed too.

## 3. The first-render problem

- Did you hit a hydration mismatch or a "localStorage is not defined" error?
  Describe what happened.

-- *ANSWER*: Yeee i tried to access localStorage before even the page mounts, and got this error, and ChatGPT told me that this is because the component can only acceess browser APIs after first mount.

- How did you fix it? (e.g. render a known state first, then read storage after
  the component mounts.)

-- *ANSWER*: ChatGPT recommended to use a default state at first mount, then changing it. So i used no ads at first, and then added ads. I also tried other option (showing ads as default, and then checking the premium status) but that was blinking ads when page is reloaded, and that did NOT look good.

- How do you know it's actually fixed? (what you checked in the console/UI)

-- *ANSWER*: I used useEffect with empty dependency array so that it will load after the first mount. Also checked the localStorage through browser and saw that my value is stored with no errors.

## 4. How the pieces connect

- Walk through one full flow in 2-3 sentences: user submits the form, then what
  happens, ending with the ads disappearing and staying gone after a refresh.

-- *ANSWER*: User submits form, and if successfully submitted, the browser sets isPremium = true in localStorage, and then updates the state variable also which is inside my component. Then the page reloads automatically(on purpose). After reload, since we cannot directly access localStorage before first mount, we load the app normally without the ads part. Then we check the localStorage for premium status, and React updates the ads part (if needed) without page reloading.

## 5. If I had another hour

- One thing you'd change, add, or clean up, and why.

-- *ANSWER*: Maybe can/cant be done in 1 hour but i would make account system (login/auth) for the app and relate the premium status with the account, rether than the device itself. So that i should not pay twice in order to use app both in my phone and computer :D
