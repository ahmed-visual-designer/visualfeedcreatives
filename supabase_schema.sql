-- VisualFeed Database Schema for Supabase

-- 1. Create Boards table
CREATE TABLE IF NOT EXISTS public.boards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  owner_email TEXT,
  name TEXT NOT NULL,
  description TEXT,
  is_public BOOLEAN DEFAULT false,
  public_slug TEXT UNIQUE,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Create Board Items table
CREATE TABLE IF NOT EXISTS public.board_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  board_id UUID REFERENCES public.boards(id) ON DELETE CASCADE NOT NULL,
  url TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT NOT NULL,
  platform TEXT NOT NULL,
  platform_id TEXT,
  platform_color TEXT,
  position INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. Enable Row Level Security (RLS)
ALTER TABLE public.boards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.board_items ENABLE ROW LEVEL SECURITY;

-- 4. RLS Policies for boards
CREATE POLICY "Users can manage their own boards"
  ON public.boards
  FOR ALL
  USING (auth.uid() = user_id);

CREATE POLICY "Anyone can view public boards"
  ON public.boards
  FOR SELECT
  USING (is_public = true);

-- 5. RLS Policies for board_items
CREATE POLICY "Users can manage items on their own boards"
  ON public.board_items
  FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.boards
      WHERE boards.id = board_items.board_id
      AND boards.user_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can view items on public boards"
  ON public.board_items
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.boards
      WHERE boards.id = board_items.board_id
      AND boards.is_public = true
    )
  );

-- ============================================================================
-- MIGRATION: Passwordless Email-Only Moodboard Sync (Mac <-> Mobile)
-- Run this block once in Supabase SQL Editor if upgrading an existing database:
-- ============================================================================
ALTER TABLE public.boards ADD COLUMN IF NOT EXISTS owner_email TEXT;
CREATE INDEX IF NOT EXISTS idx_boards_owner_email ON public.boards (owner_email);

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'boards'
      AND policyname = 'Passwordless email sync can manage boards'
  ) THEN
    CREATE POLICY "Passwordless email sync can manage boards"
      ON public.boards
      FOR ALL
      USING (owner_email IS NOT NULL)
      WITH CHECK (owner_email IS NOT NULL);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'board_items'
      AND policyname = 'Passwordless email sync can manage items'
  ) THEN
    CREATE POLICY "Passwordless email sync can manage items"
      ON public.board_items
      FOR ALL
      USING (
        EXISTS (
          SELECT 1 FROM public.boards
          WHERE boards.id = board_items.board_id
          AND boards.owner_email IS NOT NULL
        )
      )
      WITH CHECK (
        EXISTS (
          SELECT 1 FROM public.boards
          WHERE boards.id = board_items.board_id
          AND boards.owner_email IS NOT NULL
        )
      );
  END IF;
END $$;
