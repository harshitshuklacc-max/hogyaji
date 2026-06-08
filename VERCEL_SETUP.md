# Vercel + Supabase Setup (Required for Gallery/Uploads)

## 1. Create Supabase Project (Free)
1. Go to https://supabase.com → New Project
2. Copy **Project URL** and **anon key** (Settings → API)
3. Copy **service_role key** (Settings → API — keep secret)

## 2. Run Storage SQL
In Supabase → SQL Editor, paste and run `supabase-storage-policies.sql`

## 3. Add to Vercel Environment Variables
| Variable | Value |
|----------|-------|
| `SUPABASE_URL` | `https://xxxx.supabase.co` |
| `SUPABASE_SERVICE_ROLE_KEY` | service role key |
| `NEXT_PUBLIC_SUPABASE_URL` | same as SUPABASE_URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | anon key |
| `SUPABASE_BUCKET` | `education-hub` |
| `NEXT_PUBLIC_SUPABASE_BUCKET` | `education-hub` |
| `HUGGINGFACE_API_KEY` | (optional) free token from huggingface.co |

## 4. Redeploy Vercel
After adding env vars → Deployments → Redeploy

## 5. Test
- Admin → Gallery → upload image
- Admin → Settings → upload logo + building photos
- Admin → AI Images → generate with prompt
