# Ameen Tyre Shop

Online catalogue for **Ameen Tyre Shop**, Lahore. Customers browse new and used tyres and rims, then enquire on WhatsApp. There is no cart, checkout, delivery or online payment, and prices are not shown on the website.

**Stack:** Next.js 14 (App Router), Tailwind CSS, Supabase (PostgreSQL + Storage), custom admin login (bcrypt + signed session cookie).

## Features
- Public site: home, catalogue with search, filters and sorting, product detail pages, Google Map, WhatsApp enquiry buttons
- Admin panel at `/admin`: dashboard, products with multiple photos, inventory with stock history, settings, featured products
- Stock can never go below zero. Stock updates appear on the public site immediately.

## Setup
1. Create a Supabase project and run `supabase/schema.sql` in the SQL Editor (optional: `supabase/demo-products.sql`).
2. Copy `.env.example` to `.env.local` and fill in the values.
3. `npm install`
4. `npm run check` (verifies settings, database, tables, storage and admin account)
5. Create the admin account with `npm run create-admin`, or set `SETUP_TOKEN` and open `/admin/setup` once.
6. `npm run dev`, then open http://localhost:3000

Full step-by-step guide in Roman Urdu: `SETUP-ROMAN-URDU.md`.

## Environment variables
| Name | Notes |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://xxxx.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Publishable key |
| `SUPABASE_SERVICE_ROLE_KEY` | **Secret.** Server only. Never commit it. |
| `SESSION_SECRET` | 32+ random characters |
| `NEXT_PUBLIC_SITE_URL` | Your live domain |
| `SETUP_TOKEN` | Optional, for first-time admin setup in the browser |

Never commit `.env.local`. It is already in `.gitignore`.
