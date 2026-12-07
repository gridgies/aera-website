/**
 * aera:companion (AI chat + account signup) is switched off: nobody uses it,
 * and while on it exposed paid Anthropic calls and open account creation.
 * Flip to true only after supabase/migrations/004_lock_down_companion.sql
 * has been applied.
 */
export const COMPANION_ENABLED = false;
