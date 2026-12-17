-- P0-2: Fix signup role injection - force role = 'user' during signup
-- This migration prevents users from injecting their own role during signup

-- Drop and recreate the handle_new_user function with forced role = 'user'
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    'user'  -- Force role to 'user', ignore any role in metadata
  );
  RETURN NEW;
END;
$$;
