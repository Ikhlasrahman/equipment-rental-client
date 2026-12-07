# RentNest: Equipment Rental Platform

**RentNest** is an equipment rental marketplace. Owners list construction tools, cameras, vehicles, farm machines, electronics and event kit. Customers find what they need, book it for a day, week or month, and pay securely with Stripe. Admins approve every listing and manage users and rentals.

- **Live site:** https://equipment-rental-client-one.vercel.app
- **Server repo:** https://github.com/Ikhlasrahman/equipment-rental-server

## Key features

- **Authentication**: email/password register and login (password rule: uppercase, lowercase, 6+ characters) and Google login, built with BetterAuth + the MongoDB adapter. Users signing up through Google get the Customer role.
- **JWT + roles**: BetterAuth's JWT plugin issues tokens that the Express API verifies; Customer, Owner and Admin each see only their own dashboard pages.
- **All Equipment page**: server-side search (name, location), filters (category, rental type, price range, availability), sorting (price, recently added) and pagination, all kept in the URL.
- **Equipment details** (private): full info, live available quantity, owner info, terms, **favorites**, and a **booking modal** with a live total.
- **Stripe Checkout**: the booking is priced and availability-checked on the server, paid on Stripe, then confirmed on the payment success page.
- **Dashboards**:
  - **Customer**: My Rentals, Favorites, Profile.
  - **Owner**: Add Equipment (imgbb upload), My Equipment (update, delete, view), Equipment Rentals, analytics with monthly earnings charts.
  - **Admin**: All Users (change role, delete), All Equipment (approve, reject, update, delete), All Rentals (manage status), platform analytics with charts.
- **Home page**: animated banner, 6 featured items, categories, how it works, why choose us, platform stats and reviews, all animated with Framer Motion.
- Responsive layout, loading and error pages, and the Katagami "Halation" design on shadcn/ui.

## npm packages

`next` · `react` · `better-auth` · `mongodb` · `@tanstack/react-query` · `framer-motion` · `recharts` · `radix-ui` / shadcn/ui · `lucide-react` · `sonner` · `tailwindcss` · `class-variance-authority` · `cn`

## Admin login (for reviewers)

- **Email:** _add after creating the admin account_
- **Password:** _add after creating the admin account_

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```
