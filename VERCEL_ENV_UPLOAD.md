# Upload to Vercel — 2 minute guide

## Step 1 — Get Supabase keys (free)
1. Open https://supabase.com → your project (or create one)
2. Go to **Project Settings → API**
3. Copy:
   - **Project URL** → use for `SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** key → `SUPABASE_SERVICE_ROLE_KEY`
4. SQL Editor → run `supabase-storage-policies.sql`

## Step 2 — Edit `.env` file
Open `.env` in project folder and replace these 3 lines with your real Supabase values:
```
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbG...
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbG...
```
Also update `NEXT_PUBLIC_SITE_URL` to your actual Vercel URL if different.

## Step 3 — Import to Vercel
**Option A — Dashboard**
1. Vercel → your project → **Settings → Environment Variables**
2. Click **Import .env** (or paste each line)
3. Select **Production**, **Preview**, **Development**
4. Save → **Redeploy**

**Option B — CLI**
```bash
cd education-hub-chhattisgarh
vercel env pull
# or push:
vercel env add < paste from .env
```

## Files ready for upload
| File | Use |
|------|-----|
| `.env` | Import to Vercel (production) |
| `.env.production` | Same as .env — backup copy |
| `.env.local` | Local development only |

## Already filled in for you
- DATABASE_URL (Neon)
- JWT_SECRET
- SUPABASE_BUCKET names
- AI uses Pollinations (no key needed)

## Still need from you
- Supabase URL + 2 keys (required for gallery/logo uploads)
