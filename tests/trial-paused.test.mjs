import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

// Pausa de la prueba con la IA de MarchaSolo (Cesar, 17 dic).
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8")

test("las cuentas nuevas nacen sin saldo ni propuestas", () => {
  const sql = read("supabase/migrations/20261217091248_pause_trial_ai_for_new_accounts.sql")
  assert.match(sql, /allowance_usd set default 0/)
  assert.match(sql, /allowance_plans set default 0/)
})

test("la web y el registro avisan de la pausa", () => {
  assert.match(read("src/components/marketing-layout.tsx"), /<TrialPausedNotice \/>/)
  assert.match(read("src/app/(auth)/crear-cuenta/page.tsx"), /TRIAL_PAUSED_MESSAGE/)
  assert.match(read("src/app/precios/page.tsx"), /TRIAL_PAUSED \? "Crear cuenta"/)
})
