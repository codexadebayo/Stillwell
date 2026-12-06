# The Stillwell

A Next.js hotel frontend prototype. The hotel, availability, rates, financials, and all transactions are illustrative. No authentication, payment, or backend service is connected.

## Run locally

Requires Node.js 20 or later.

```sh
npm install
npm run dev
```

Open http://localhost:3000 and select **Sign in**. The portal offers two demo roles:

- Guest: `guest@stillwell.demo` / `stillwell`
- Manager: `manager@stillwell.demo` / `stillwell`

All bookings, requests, reviews, room changes, and expenses live in memory and reset when the page refreshes. Switching roles with Sign out preserves the current demo session. The role selector is not security; real authentication and server-side authorization are required before production. The checkout simulates Paystack outcomes and never collects payment details.

Use `npm run build` and `npm start` for a production build. Images and the Inter font are loaded from external providers and require an internet connection.
