import { TRIAL_PAUSED, TRIAL_PAUSED_MESSAGE } from "@/lib/pricing"

// Aviso de las páginas públicas mientras la prueba con la IA de MarchaSolo está
// en pausa (TRIAL_PAUSED). No se muestra nada cuando la prueba funciona.
export function TrialPausedNotice() {
  if (!TRIAL_PAUSED) return null
  return (
    <aside aria-label="Aviso sobre la prueba gratuita" className="border-b border-[var(--ms-line)] bg-[var(--ms-paper)]">
      <p className="site-container m-0 py-3 text-sm text-[var(--ms-navy)]">
        <strong>Prueba en pausa.</strong> {TRIAL_PAUSED_MESSAGE}
      </p>
    </aside>
  )
}
