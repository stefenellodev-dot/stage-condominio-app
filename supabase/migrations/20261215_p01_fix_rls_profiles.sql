-- P0-1: Fix RLS profiles - prevent non-superadmin from updating role
-- This migration adds a trigger to prevent non-superadmin users from updating their role
-- RLS policies cannot reference OLD/NEW, so a trigger is required

-- Drop the existing UPDATE policy and recreate with proper restrictions
DROP POLICY IF EXISTS "Actualización de perfiles" ON public.profiles;

-- New UPDATE policy: users can update their own profile (but role change blocked by trigger)
CREATE POLICY "Actualización de perfiles" ON public.profiles
    FOR UPDATE
    USING (
        (auth.uid() = id) OR is_superadmin()
    )
    WITH CHECK (
        (auth.uid() = id) OR is_superadmin()
    );

-- Create trigger function to prevent role changes by non-superadmins
CREATE OR REPLACE FUNCTION public.prevent_role_update()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    -- If the role is being changed and the user is not a superadmin, raise an exception
    IF NEW.role IS DISTINCT FROM OLD.role THEN
        IF NOT is_superadmin() THEN
            RAISE EXCEPTION 'No tienes permisos para cambiar el rol de usuario';
        END IF;
    END IF;
    RETURN NEW;
END;
$$;

-- Drop existing trigger if exists
DROP TRIGGER IF EXISTS prevent_role_update ON public.profiles;

-- Create trigger to prevent role changes by non-superadmins
CREATE TRIGGER prevent_role_update
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW
    EXECUTE FUNCTION public.prevent_role_update();

-- Grant execute permission on the function
GRANT EXECUTE ON FUNCTION public.prevent_role_update() TO authenticated, anon, service_role;