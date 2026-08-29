-- =======================================================================================
-- LUXEMARKET - ADDITIONAL SCHEMA (Advanced eCommerce Features)
-- Run this script in your Supabase SQL Editor to add advanced features
-- =======================================================================================

-- 1. User Addresses Table (Manage multiple shipping/billing addresses)
CREATE TABLE IF NOT EXISTS public.user_addresses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  title TEXT, -- e.g., 'Home', 'Office'
  is_default BOOLEAN DEFAULT false,
  address_line1 TEXT NOT NULL,
  address_line2 TEXT,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  postal_code TEXT NOT NULL,
  country TEXT NOT NULL DEFAULT 'IN',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Wishlists Table (Save favorite products)
CREATE TABLE IF NOT EXISTS public.wishlists (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

-- 3. Product Variants Table (Support for Sizes, Colors, etc.)
CREATE TABLE IF NOT EXISTS public.product_variants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
  sku TEXT UNIQUE,
  variant_name TEXT NOT NULL, -- e.g., 'Size', 'Color'
  variant_value TEXT NOT NULL, -- e.g., 'Large', 'Red'
  price_adjustment DECIMAL(10,2) DEFAULT 0, -- Extra cost for this variant
  stock INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =======================================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =======================================================================================

ALTER TABLE public.user_addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_variants ENABLE ROW LEVEL SECURITY;

-- User Addresses: Users manage their own, Admin manages all
CREATE POLICY "Users manage own addresses" 
ON public.user_addresses FOR ALL 
USING (auth.uid() = user_id);

CREATE POLICY "Admin manage all addresses" 
ON public.user_addresses FOR ALL 
USING (public.is_admin());

-- Wishlists: Users manage their own
CREATE POLICY "Users manage own wishlists" 
ON public.wishlists FOR ALL 
USING (auth.uid() = user_id);

-- Product Variants: Public read, Admin write
CREATE POLICY "Public read variants" 
ON public.product_variants FOR SELECT 
USING (true);

CREATE POLICY "Admin manage variants" 
ON public.product_variants FOR ALL 
USING (public.is_admin());

-- =======================================================================================
-- TRIGGERS
-- =======================================================================================

-- Auto-update updated_at for user_addresses
CREATE TRIGGER update_user_addresses_updated_at 
  BEFORE UPDATE ON public.user_addresses 
  FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
