-- Promote an existing, confirmed Supabase Auth account to administrator.
-- Replace this value with the exact account email before running in Supabase SQL Editor.
DO $promote_admin$
DECLARE
  target_email text := 'replace-with-account-email@example.com';
  target_user_id uuid;
  previous_role text;
BEGIN
  IF target_email = 'replace-with-account-email@example.com' THEN
    RAISE EXCEPTION 'Edit target_email in scripts/promote-admin.sql before running.';
  END IF;

  SELECT id INTO target_user_id
  FROM auth.users
  WHERE lower(email) = lower(target_email);

  IF target_user_id IS NULL THEN
    RAISE EXCEPTION 'No Supabase Auth user found for %.', target_email;
  END IF;

  SELECT role INTO previous_role
  FROM public.profiles
  WHERE id = target_user_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Profile row is missing for %. Confirm the user has completed signup.', target_email;
  END IF;

  IF previous_role = 'admin' THEN
    RAISE NOTICE '% is already an administrator.', target_email;
    RETURN;
  END IF;

  UPDATE public.profiles
  SET role = 'admin', updated_at = now()
  WHERE id = target_user_id;

  INSERT INTO public.platform_audit_events (
    event_type,
    actor_id,
    target_type,
    target_id,
    before_data,
    after_data,
    details
  ) VALUES (
    'profile_role_changed',
    NULL,
    'profiles',
    target_user_id,
    jsonb_build_object('role', previous_role),
    jsonb_build_object('role', 'admin'),
    jsonb_build_object('source', 'manual_supabase_sql_editor', 'email', target_email)
  );

  RAISE NOTICE 'Promoted % to administrator.', target_email;
END;
$promote_admin$;
