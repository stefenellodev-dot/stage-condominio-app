-- P0-1: Fix RLS profiles - prevent non-superadmin from updating role
-- This migration adds a policy to prevent non-superadmin users from updating their role

-- Drop the existing UPDATE policy and recreate with proper restrictions
DROP POLICY IF EXISTS "Actualización de perfiles" ON public.profiles;

-- New UPDATE policy: users can update their own profile but NOT the role field unless superadmin
CREATE POLICY "Actualización de perfiles" ON public.profiles
    FOR UPDATE
    USING (
        (auth.uid() = id) OR is_superadmin()
    )
    WITH CHECK (
        -- Users can update their own profile
        (auth.uid() = id) 
        -- But they cannot change their role unless they are superadmin
        AND (
            -- If trying to update role, must be superadmin
            (NEW.role = OLD.role) OR is_superadmin()
        )
    );
