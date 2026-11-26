-- ==============================================================================
-- KUROKI JAPANESE GASTRONOMY - SUPABASE DATABASE INITIALIZATION & RLS POLICIES
-- Created according to Supabase Security & RLS best practices
-- ==============================================================================

-- 1. Create Reservations Table
CREATE TABLE IF NOT EXISTS public.reservations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    reservation_date DATE NOT NULL,
    reservation_time TEXT NOT NULL,
    guests INTEGER NOT NULL CHECK (guests >= 1 AND guests <= 20),
    seating_preference TEXT NOT NULL DEFAULT 'salao-principal',
    special_requests TEXT,
    status TEXT NOT NULL DEFAULT 'pendente' CHECK (status IN ('pendente', 'confirmada', 'cancelada')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 2. Create Menu Items Table
CREATE TABLE IF NOT EXISTS public.menu_items (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    kanji TEXT,
    category TEXT NOT NULL CHECK (category IN ('omakase', 'sashimi', 'nigiri', 'quentes', 'coqueteis')),
    description TEXT NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    is_chef_special BOOLEAN DEFAULT false,
    allergens TEXT[] DEFAULT '{}',
    serves TEXT,
    image_url TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 3. Create Contact Messages Table
CREATE TABLE IF NOT EXISTS public.contact_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- ==============================================================================
-- SECURITY & ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

-- Enable RLS on all exposed tables
ALTER TABLE public.reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Reservations:
-- Anyone (anon / customers) can submit a new reservation
CREATE POLICY "Public anonymous insert for reservations"
ON public.reservations
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Authenticated staff/admins can view and update reservations
CREATE POLICY "Staff read reservations"
ON public.reservations
FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Staff update reservations"
ON public.reservations
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- Menu Items:
-- Anyone can read the menu
CREATE POLICY "Public read for menu_items"
ON public.menu_items
FOR SELECT
TO anon, authenticated
USING (true);

-- Only authenticated managers can modify menu
CREATE POLICY "Authenticated staff write menu_items"
ON public.menu_items
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Contact Messages:
-- Anyone can send a message/inquiry
CREATE POLICY "Public insert for contact_messages"
ON public.contact_messages
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Staff read contact messages
CREATE POLICY "Staff read contact_messages"
ON public.contact_messages
FOR SELECT
TO authenticated
USING (true);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_reservations_date ON public.reservations (reservation_date);
CREATE INDEX IF NOT EXISTS idx_menu_items_category ON public.menu_items (category);
