-- Pausa de la IA (Cesar, 17 dic 2026): las cuentas nuevas no reciben saldo ni
-- propuestas con la clave de MarchaSolo. Ya aplicada en producción.
-- Para deshacer, en otra migración: set default 1.00 y set default 2; y dar
-- saldo a las cuentas creadas durante la pausa, que nacieron con 0. Después,
-- TRIAL_PAUSED = false en src/lib/pricing.ts.
alter table public.workspace_trial_credits
  alter column allowance_usd set default 0,
  alter column allowance_plans set default 0;
