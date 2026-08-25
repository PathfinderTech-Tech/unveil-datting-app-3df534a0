-- The guard is only ever invoked by the trigger; it must not be callable
-- directly through the API.
REVOKE EXECUTE ON FUNCTION public.guard_conversation_participants() FROM PUBLIC, anon, authenticated;