# SA Boutique / Clrina Store

Full-stack Next.js 14 + Prisma + Tailwind CSS e-commerce storefront and admin dashboard.

## Deploying to Vercel (with PostgreSQL + Firebase Storage)

1. **Create a PostgreSQL database** (for example via Vercel Marketplace: Neon, Supabase, or Prisma Postgres).
2. **Set up Firebase Storage**:
   - Create/open your project in [Firebase Console](https://console.firebase.google.com/) and enable **Storage**.
   - Note your Storage bucket name (e.g. `your-project.firebasestorage.app` or `your-project.appspot.com`).
   - Go to **Project Settings -> Service accounts -> Generate new private key** to download the JSON credentials.
3. **Import this GitHub repository** (`sasaadzafer-art/saboutique.store`) into Vercel.
4. **Configure Environment Variables** in Vercel Project Settings -> Environment Variables:
   - `DATABASE_URL`: Your PostgreSQL connection string (from step 1)
   - `JWT_SECRET`: A strong random secret string for signing auth cookies
   - `NEXT_PUBLIC_APP_NAME`: Store name (e.g. `SA Boutique` or `CLRINA LUXE`)
   - `NEXT_PUBLIC_CURRENCY`: `PKR`
   - `NEXT_PUBLIC_CURRENCY_SYMBOL`: `Rs.`
   - `FIREBASE_STORAGE_BUCKET`: Your Firebase Storage bucket name
   - `FIREBASE_PROJECT_ID`: From your Firebase service account JSON (`project_id`)
   - `FIREBASE_CLIENT_EMAIL`: From your Firebase service account JSON (`client_email`)
   - `FIREBASE_PRIVATE_KEY`: From your Firebase service account JSON (`private_key`) — or use `FIREBASE_SERVICE_ACCOUNT_KEY` with the full JSON
5. **Push the Prisma schema and seed data** against your PostgreSQL `DATABASE_URL` (run once locally with your production `DATABASE_URL` in `.env`):
   ```bash
   npx prisma db push
   npm run db:seed
   npm run db:import
   ```
6. **Deploy** on Vercel (`npm run build` runs `prisma generate && next build`).

> Existing catalog images are committed under `public/uploads/`. New images uploaded from `/admin` (Products, Categories, Banners) are stored in Firebase Storage when Firebase environment variables are set (and fall back to `public/uploads/` locally when running without Firebase credentials).
