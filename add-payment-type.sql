-- =======================================================================================
-- LUXEMARKET - SCHEMA FIX FOR CASH ON DELIVERY
-- Run this script in your Supabase SQL Editor to fix the PGRST204 error
-- =======================================================================================

-- Add the missing payment_type column to the orders table
ALTER TABLE public.orders 
ADD COLUMN IF NOT EXISTS payment_type TEXT DEFAULT 'ONLINE' CHECK (payment_type IN ('ONLINE', 'COD'));

-- Force PostgREST to reload the schema cache so the API immediately recognizes the new column
NOTIFY pgrst, 'reload schema';
