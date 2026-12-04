-- Products that are files to download. Idempotent.
-- The file itself lives in a private bucket and its path in a table only the service key reads: products is readable
-- through the public product functions, so nothing about the file is stored there.

ALTER TABLE public.products ADD COLUMN IF NOT EXISTS kind text NOT NULL DEFAULT 'physical';
ALTER TABLE public.products DROP CONSTRAINT IF EXISTS products_kind_check;
ALTER TABLE public.products ADD CONSTRAINT products_kind_check CHECK (kind IN ('physical', 'digital'));

CREATE TABLE IF NOT EXISTS public.product_files (
  product_id uuid PRIMARY KEY REFERENCES public.products(id) ON DELETE CASCADE,
  path text NOT NULL,
  filename text NOT NULL,
  size_bytes bigint NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.product_files ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.product_files FROM anon, authenticated;

-- No storage policies: only the service key reads or writes; buyers get short signed links from /api/download.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('product-files', 'product-files', false, 52428800, ARRAY['application/pdf', 'application/zip', 'application/epub+zip'])
ON CONFLICT (id) DO UPDATE
SET public = false,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

-- The buyer's separate consent to immediate delivery and to losing the withdrawal right, as shown to them.
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS digital_consent_at timestamptz;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS digital_consent_text text;

ALTER TABLE public.order_items ADD COLUMN IF NOT EXISTS downloads integer NOT NULL DEFAULT 0;

-- Counts one download unless the limit is used up; one statement, so two clicks cannot both take the last one.
CREATE OR REPLACE FUNCTION public.claim_download(item_uuid uuid, max_downloads integer)
RETURNS boolean
LANGUAGE sql
SET search_path = public
AS $$
  WITH taken AS (
    UPDATE public.order_items SET downloads = downloads + 1
    WHERE id = item_uuid AND downloads < max_downloads
    RETURNING 1
  )
  SELECT EXISTS (SELECT 1 FROM taken);
$$;
REVOKE ALL ON FUNCTION public.claim_download(uuid, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.claim_download(uuid, integer) TO service_role;
