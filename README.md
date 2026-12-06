# Shree Krupa Setu Kendra

A bilingual (English/Marathi) starter website for a single cyber cafe / Setu Kendra.

## Features in this starter
- Premium responsive customer-facing website
- English / Marathi interface toggle
- Government and digital service catalogue
- Service-specific preliminary document checklist
- Customer registration and login with Supabase Auth
- Service request submission and private document upload
- Request ID tracking
- Owner-only dashboard, request status and payment updates
- Daily request / payment summary
- Customer feedback submission
- WhatsApp click-to-chat (configure shop number)

## Important before launch
This is a working starter, not an official government portal. Document checklists are examples only. Verify every document requirement against the current official portal / local authority before publishing. Do not claim government affiliation. Do not collect OTPs, passwords, or unnecessary sensitive documents. Obtain consent and set a retention/deletion policy for customer files.

## 1. Requirements
- Node.js LTS
- Git
- GitHub account
- Supabase account
- Vercel account

## 2. Run locally
```bash
npm install
cp .env.example .env
```
Fill `.env` with your Supabase project URL and anon/public key, then:
```bash
npm run dev
```
Open the local URL shown by Vite.

## 3. Configure Supabase
1. Create a Supabase project.
2. Open SQL Editor.
3. Run `supabase/schema.sql`.
4. In Authentication settings, configure email confirmation and allowed redirect URLs.
5. Create a customer account on your website.
6. In Supabase > Authentication > Users, copy the owner's user UUID.
7. In SQL Editor run:
   ```sql
   update public.profiles set role = 'admin' where id = 'OWNER_AUTH_USER_UUID';
   ```
8. Sign out and sign in again as the owner. Open `/` and use Owner dashboard if it appears. If role does not refresh, reload the page.
9. Keep the `customer-documents` bucket private.

## 4. Environment variables
Create `.env` in the project root:
```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
VITE_SHOP_WHATSAPP=91XXXXXXXXXX
VITE_SHOP_PHONE=+91 XXXXX XXXXX
```
Use only the Supabase anon/publishable key in the browser. Never use the `service_role` key in React, GitHub, or Vercel frontend environment variables.

## 5. Push to GitHub
Create an empty GitHub repository, then run:
```bash
git init
git add .
git commit -m "Build Shree Krupa Setu Kendra website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/shree-krupa-setu-kendra.git
git push -u origin main
```
Do not commit `.env`. `.gitignore` excludes it.

## 6. Deploy to Vercel
1. Sign in to Vercel.
2. Add New > Project and import the GitHub repository.
3. Framework preset: Vite.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Add the same `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_SHOP_WHATSAPP`, and `VITE_SHOP_PHONE` environment variables in Vercel project settings.
7. Deploy.
8. Add the deployed Vercel domain to Supabase Authentication > URL Configuration > Redirect URLs.

## 7. Current starter limitations / next upgrades
- Payment status is manually updated by the owner; no payment gateway is connected.
- WhatsApp is click-to-chat only; automated WhatsApp messages require WhatsApp Business Platform approval and a backend/edge function.
- The public tracking form uses a hard-to-guess request code. For production, add an additional verification step (e.g. registered mobile OTP) before revealing personal application details.
- Add customer request history, document deletion controls, feedback admin view, CSV/PDF reports, audit logs, CAPTCHA / rate limits, and backup policy before handling real sensitive documents.
- Add official links and verified document checklists for each service.
