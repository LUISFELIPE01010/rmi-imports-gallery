ALTER TABLE public.products
  ADD COLUMN IF NOT EXISTS extra_categories text[] NOT NULL DEFAULT '{}'::text[],
  ADD COLUMN IF NOT EXISTS compare_at_price numeric;

CREATE INDEX IF NOT EXISTS products_extra_categories_idx ON public.products USING GIN (extra_categories);