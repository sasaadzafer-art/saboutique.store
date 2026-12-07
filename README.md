# SA Boutique / Clrina Store

Full-stack Next.js 14 + Prisma + Tailwind CSS e-commerce storefront and admin dashboard.

## Deploying to Vercel (with PostgreSQL + Vercel Blob / Firebase Storage)

1. **Create a PostgreSQL database** in Vercel Project -> **Storage** (e.g. Prisma Postgres or Neon).
2. **Create a Vercel Blob Store** in Vercel Project -> **Storage -> Blob** (Public access) so `BLOB_READ_WRITE_TOKEN` is auto-configured for admin image uploads (no billing card needed).
   - *Optional alternative:* You can also use **Firebase Storage** by setting `FIREBASE_STORAGE_BUCKET` and `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` (or `FIREBASE_SERVICE_ACCOUNT_KEY`).
3. **Import this GitHub repository** (`sasaadzafer-art/saboutique.store`) into Vercel.
4. **Configure Environment Variables** in Vercel Project Settings -> Environment Variables:
   - `DATABASE_URL`: Auto-set by Vercel Postgres/Neon (or paste your PostgreSQL connection string)
   - `BLOB_READ_WRITE_TOKEN`: Auto-set by Vercel Blob
   - `JWT_SECRET`: A strong random secret string for signing auth cookies
   - `NEXT_PUBLIC_APP_NAME`: Store name (e.g. `SA Boutique` or `CLRINA LUXE`)
   - `NEXT_PUBLIC_CURRENCY`: `PKR`
   - `NEXT_PUBLIC_CURRENCY_SYMBOL`: `Rs.`
5. **Push the Prisma schema and seed data** against your PostgreSQL `DATABASE_URL` (run once locally with your production `DATABASE_URL` in `.env`):
   ```bash
   npx prisma db push
   npm run db:seed
   npm run db:import
   ```
6. **Deploy** on Vercel (`npm run build` runs `prisma generate && next build`).

> Existing catalog images are committed under `public/uploads/`. New images uploaded from `/admin` (Products, Categories, Banners) are stored in Vercel Blob (if `BLOB_READ_WRITE_TOKEN` is set), Firebase Storage (if Firebase env vars are set), or `public/uploads/` locally.
