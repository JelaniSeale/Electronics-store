# Electronics and gaming store (Trinidad and Tobago)

Next.js (App Router), React, TypeScript, Tailwind CSS, Lucide icons and Supabase.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

With no `.env.local` it runs in **demo mode**: sample catalogue, demo stock, orders are not saved,
and `/admin` is a read-only preview.

## Folders

```
src/app/          pages, server actions, admin
src/components/   products, cart, checkout, admin, header, footer
src/lib/          types, catalogue, pricing, auth, Supabase clients
src/data/         sample catalogue (demo mode)
supabase/         schema.sql and seed.sql
scripts/          build-seed.py regenerates both sample files
public/images/    illustrations (replace with your photography)
```

## Connect Supabase

1. Create a project at supabase.com.
2. In the SQL Editor run `supabase/schema.sql`, then `supabase/seed.sql`.
3. Copy `.env.example` to `.env.local` and fill in the URL, anon key and service role key.
4. In Authentication > URL Configuration set the Site URL and add `<site>/auth/confirm` as a redirect URL.
5. Register on `/account`, confirm your email, then run:
   `insert into public.admin_users (user_id) select id from auth.users where email = 'you@example.com';`
6. Open `/admin`. Every seeded product has **unconfirmed stock**, so nothing can be bought until you
   check the price, set the quantity and tick "I have confirmed this stock".

## Push to GitHub

Create an empty repository on github.com, then in this folder:

```bash
git init
git add .
git commit -m "Initial store"
git branch -M main
git remote add origin https://github.com/YOUR-NAME/YOUR-REPO.git
git push -u origin main
```

`.gitignore` keeps `.env.local` out of the repository. Never commit keys.

## Deploy to Vercel

Import the repository at vercel.com/new, add the variables from `.env.example`
(set `NEXT_PUBLIC_SITE_URL` to your live address) and deploy.

## Card payments: for your developer

No payment provider is connected. `src/components/checkout/CardFields.tsx` is a **test-only** form:
its values never leave the browser, only test numbers are accepted and card orders are flagged
`is_test` (no stock used, no revenue counted).

To go live:

- **Replace** that component with the provider's hosted payment page or hosted fields. Do not post
  card numbers or CVVs to this app or to Supabase.
- In `src/app/checkout/actions.ts`, stop setting `is_test` for card orders and start the provider's payment.
- Verify the result on the server, then call the `mark_paid` database function.
- Release stock for unpaid orders (`set_order_status(id, 'cancelled')`).
- Confirm the provider accepts Trinidad and Tobago merchants. WiPay is a local option to evaluate.

Until then, switch off "Card" in Admin > Settings before taking real orders if you do not want
customers to see the test form.

## Before launch

- Verify every price. They are estimates, not researched market prices.
- Verify specifications against your actual units, and add colour and battery health for used phones.
- Add your own product photos. Three sample listings link to Wikimedia Commons files; check they load
  and follow each file's licence.
- Set delivery fees, contact details and social links in Admin > Settings.
- Rewrite the About, Privacy and Terms drafts and add returns and warranty terms.

## Not included

Online payment, order emails, rate limiting on forms (add bot protection before heavy traffic),
password reset, and refunds.
