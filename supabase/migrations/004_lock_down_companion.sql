-- =====================================================================
-- 004: lock down aera:companion (2026-12). Run in Supabase SQL Editor
-- BEFORE setting COMPANION_ENABLED = true in src/lib/features.ts.
-- =====================================================================

-- 1) Users may update their quiz data, but never their own approval status
--    (profiles_update_own allowed `approved = true` → skip the waitlist).
REVOKE UPDATE ON public.profiles FROM anon, authenticated;
GRANT UPDATE (
  vorname, hormone_profile, secondary_profile, endo_flag, poi_warning,
  hp_overlap, quiz_scores, quiz_answers, age_group, klarheit
) ON public.profiles TO authenticated;

-- 2) Deleting own messages/conversations reset the 5-message beta limit
--    (→ unlimited paid AI calls). The app never deletes them, so drop it.
DROP POLICY IF EXISTS "messages_delete_own" ON public.messages;
DROP POLICY IF EXISTS "conversations_delete_own" ON public.conversations;

-- 3) Cap stored message size (the API should also reject long input).
ALTER TABLE public.messages
  ADD CONSTRAINT messages_content_len CHECK (char_length(content) <= 8000) NOT VALID;
