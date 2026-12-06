# SA Boutique / Clrina Store

Full-stack Next.js 14 + Prisma + Tailwind CSS e-commerce storefront and admin dashboard.

## Deploying to Vercel (with PostgreSQL)

1. **Create a PostgreSQL database** (for example via Vercel Marketplace: Neon, Supabase, or Prisma Postgres).
2. **Import this GitHub repository** (`sasaadzafer-art/saboutique.store`) into Vercel.
3. **Configure Environment Variables** in Vercel Project Settings -> Environment Variables:
   - `DATABASE_URL`: Your PostgreSQL connection string (from step 1)
   - `JWT_SECRET`: A strong random secret string for signing auth cookies
   - `NEXT_PUBLIC_APP_NAME`: Store name (e.g. `SA Boutique` or `CLRINA LUXE`)
   - `NEXT_PUBLIC_CURRENCY`: `PKR`
   - `NEXT_PUBLIC_CURRENCY_SYMBOL`: `Rs.`
4. **Push the Prisma schema and seed data** against your PostgreSQL `DATABASE_URL` (run once locally with your production `DATABASE_URL` in `.env`):
   ```bash
   npx prisma db push
   npm run db:seed
   npm run db:import
   ```
5. **Deploy** on Vercel (`npm run build` runs `prisma generate && next build`).

> Note: Existing catalog images are committed under `public/uploads/`. Because Vercel's serverless filesystem is read-only at runtime, adding new images in `/admin` on Vercel requires pasting an external image URL (or integrating cloud storage such as Vercel Blob or Cloudinary).
