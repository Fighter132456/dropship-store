-- Product videos in the same bucket as the photos: MP4 up to 25 MB (the limit is per bucket; photos are checked by the
-- code that uploads them). Public read through the public URL, no policies: only the service key writes. Idempotent.
UPDATE storage.buckets
SET file_size_limit = 26214400,
    allowed_mime_types = ARRAY['image/jpeg', 'video/mp4']
WHERE id = 'product-images';
