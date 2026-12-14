DROP POLICY IF EXISTS "Public can read product images" ON storage.objects;

CREATE POLICY "Public can read published product images"
ON storage.objects
FOR SELECT
TO anon
USING (
  bucket_id = 'product-images'
  AND EXISTS (
    SELECT 1
    FROM public.products
    WHERE products.published = true
      AND products.image_path = storage.objects.name
  )
);

CREATE POLICY "Authenticated users can read product images"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'product-images'
  AND (
    EXISTS (
      SELECT 1
      FROM public.products
      WHERE products.published = true
        AND products.image_path = storage.objects.name
    )
    OR (select public.has_role((select auth.uid()), 'admin'))
  )
);