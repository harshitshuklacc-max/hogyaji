-- FIX: "Bucket not found" error
-- Run this ONCE in Supabase SQL Editor:
-- https://supabase.com/dashboard/project/brvjjbjcophnzkladsgn/sql/new

-- 1. Create the storage bucket
INSERT INTO storage.buckets (id, name, public, file_size_limit, avif_autodetection)
VALUES ('education-hub', 'education-hub', true, 104857600, false)
ON CONFLICT (id) DO UPDATE SET
  public = true,
  file_size_limit = 104857600;

-- 2. Remove old policies (ignore errors if they don't exist)
DROP POLICY IF EXISTS "Public read access" ON storage.objects;
DROP POLICY IF EXISTS "Allow uploads" ON storage.objects;
DROP POLICY IF EXISTS "Allow updates" ON storage.objects;
DROP POLICY IF EXISTS "Allow deletes" ON storage.objects;
DROP POLICY IF EXISTS "Anon read education hub" ON storage.objects;
DROP POLICY IF EXISTS "Anon upload education hub" ON storage.objects;
DROP POLICY IF EXISTS "Anon update education hub" ON storage.objects;
DROP POLICY IF EXISTS "Anon delete education hub" ON storage.objects;
DROP POLICY IF EXISTS "Service role all education hub" ON storage.objects;

-- 3. Allow everyone to read files (public gallery)
CREATE POLICY "Anon read education hub" ON storage.objects
  FOR SELECT TO public
  USING (bucket_id = 'education-hub');

-- 4. Allow uploads (gallery, logo, building photos)
CREATE POLICY "Anon upload education hub" ON storage.objects
  FOR INSERT TO public
  WITH CHECK (bucket_id = 'education-hub');

CREATE POLICY "Anon update education hub" ON storage.objects
  FOR UPDATE TO public
  USING (bucket_id = 'education-hub');

CREATE POLICY "Anon delete education hub" ON storage.objects
  FOR DELETE TO public
  USING (bucket_id = 'education-hub');

-- 5. Verify bucket was created
SELECT id, name, public FROM storage.buckets WHERE id = 'education-hub';
