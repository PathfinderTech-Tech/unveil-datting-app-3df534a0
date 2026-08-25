-- 1. Recreate the UPDATE policy with an explicit WITH CHECK so the row must
--    still belong to the caller after the update.
DROP POLICY IF EXISTS conv_update ON public.conversations;

CREATE POLICY conv_update ON public.conversations
  FOR UPDATE TO authenticated
  USING (auth.uid() = user_a OR auth.uid() = user_b)
  WITH CHECK (auth.uid() = user_a OR auth.uid() = user_b);

-- 2. Guard trigger: pin the identity columns of a conversation. A participant
--    must never be able to reassign user_a/user_b (or id) to another user,
--    which would hand the whole message history to someone who never matched.
CREATE OR REPLACE FUNCTION public.guard_conversation_participants()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.id IS DISTINCT FROM OLD.id
     OR NEW.user_a IS DISTINCT FROM OLD.user_a
     OR NEW.user_b IS DISTINCT FROM OLD.user_b THEN
    RAISE EXCEPTION 'Conversation participants cannot be changed';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS guard_conversation_participants ON public.conversations;
CREATE TRIGGER guard_conversation_participants
  BEFORE UPDATE ON public.conversations
  FOR EACH ROW EXECUTE FUNCTION public.guard_conversation_participants();