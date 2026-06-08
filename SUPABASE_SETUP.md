# Supabase CLI (optional — for local dev)

Project ref: `brvjjbjcophnzkladsgn`
Project URL: `https://brvjjbjcophnzkladsgn.supabase.co`

```bash
supabase login
supabase init
supabase link --project-ref brvjjbjcophnzkladsgn
```

## One required step before Vercel works

Gallery + AI image save need the **service role / secret key** (not the publishable key).

1. Open https://supabase.com/dashboard/project/brvjjbjcophnzkladsgn/settings/api
2. Copy **service_role** secret (or `sb_secret_...` key)
3. Paste into `.env` as:
   ```
   SUPABASE_SERVICE_ROLE_KEY=your-secret-key-here
   ```
4. Run `supabase-storage-policies.sql` in SQL Editor
5. Import `.env` to Vercel → Redeploy

## What's already in .env

| Variable | Value |
|----------|-------|
| SUPABASE_URL | https://brvjjbjcophnzkladsgn.supabase.co |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | sb_publishable_GLNnQTgdoKQfQDdi7Vb8BA_QRmEN3O8 |
| DATABASE_URL | Neon (unchanged) |

## Note on Postgres connection string

Your Supabase Postgres URL is for direct DB access only. This app uses **Neon** for app data and **Supabase Storage** for files — keep both.
