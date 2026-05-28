-- ============================================================
-- Migration: Credits V2
-- - Add balance_cached to users for fast UI reads
-- - Trigger to keep balance_cached in sync with credits ledger
-- - Extend credits.type to allow migration_adjustment
-- - ×10 migration for all existing users with positive balance
-- ============================================================

-- 1. Extend the credits.type check constraint
ALTER TABLE public.credits DROP CONSTRAINT IF EXISTS credits_type_check;
ALTER TABLE public.credits ADD CONSTRAINT credits_type_check
  CHECK (type IN ('purchase', 'usage', 'subscription', 'bonus', 'migration_adjustment', 'admin_adjustment'));

-- 2. Add balance_cached column to users
ALTER TABLE public.users
  ADD COLUMN IF NOT EXISTS balance_cached INTEGER NOT NULL DEFAULT 0;

-- 3. Backfill from current ledger state
UPDATE public.users u
SET balance_cached = (
  SELECT COALESCE(SUM(c.amount), 0)
  FROM public.credits c
  WHERE c.user_id = u.id
);

-- 4. Trigger function: recalculates balance_cached from full ledger
CREATE OR REPLACE FUNCTION public.update_user_balance_cached()
RETURNS TRIGGER AS $$
DECLARE
  v_user_id UUID;
BEGIN
  v_user_id := COALESCE(NEW.user_id, OLD.user_id);
  UPDATE public.users
  SET balance_cached = (
    SELECT COALESCE(SUM(amount), 0)
    FROM public.credits
    WHERE user_id = v_user_id
  )
  WHERE id = v_user_id;
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 5. Trigger on credits table (INSERT / UPDATE / DELETE)
DROP TRIGGER IF EXISTS sync_balance_cached ON public.credits;
CREATE TRIGGER sync_balance_cached
  AFTER INSERT OR UPDATE OR DELETE ON public.credits
  FOR EACH ROW EXECUTE FUNCTION public.update_user_balance_cached();

-- 6. ×10 migration for existing users with positive balance
--    Inserts a migration_adjustment record for each eligible user.
--    Amount = current_balance × 9  →  new total = old × 10
--    The trigger above will update balance_cached automatically.
DO $$
DECLARE
  rec RECORD;
  v_current_balance INTEGER;
  v_adjustment      INTEGER;
  v_new_balance     INTEGER;
BEGIN
  FOR rec IN SELECT id FROM public.users LOOP
    SELECT COALESCE(SUM(amount), 0)
    INTO v_current_balance
    FROM public.credits
    WHERE user_id = rec.id;

    IF v_current_balance > 0 THEN
      v_adjustment  := v_current_balance * 9;
      v_new_balance := v_current_balance * 10;

      INSERT INTO public.credits (user_id, amount, type, description, balance_after)
      VALUES (
        rec.id,
        v_adjustment,
        'migration_adjustment',
        'Migration v2 : ajustement ×10 pour alignement nouveaux coûts',
        v_new_balance
      );
    END IF;
  END LOOP;
END;
$$;
