import Link from "next/link"
import { Suspense } from "react"
import { Sheet } from "@/components/sheet"
import { PLANS, TRIAL_PAUSED, TRIAL_PAUSED_MESSAGE } from "@/lib/pricing"
import { publicPageMetadata } from "@/lib/seo"
import { SignupForm } from "./signup-form"

export const metadata = publicPageMetadata({
  title: "Crear cuenta gratis",
  description:
    "Crear una cuenta permite descubrir qué tareas del negocio pueden automatizarse, antes de conectar las aplicaciones.",
  path: "/crear-cuenta",
})

type SignupPageProps = { searchParams: Promise<{ plan?: string | string[] }> }

export default function SignupPage({ searchParams }: SignupPageProps) {
  return (
    <Suspense fallback={<SignupPageFallback />}>
      <SignupContent searchParams={searchParams} />
    </Suspense>
  )
}

async function SignupContent({ searchParams }: SignupPageProps) {
  const { plan: planId } = await searchParams
  const plan = typeof planId === "string" ? PLANS.find((item) => item.id === planId) : undefined

  return (
    <Sheet
      title="Comenzar con MarchaSolo"
      intro={
        plan
          ? `Plan seleccionado: ${plan.name} (${plan.price}${plan.period}). Inicio sin costo y sin tarjeta. Identificar qué conviene mejorar en el negocio.`
          : "Sin costo y sin tarjeta. Identificar qué conviene mejorar; si aún no está definido, es posible descubrir oportunidades durante el proceso."
      }
      story="signup"
      footer={<SignupFooter />}
    >
      {TRIAL_PAUSED ? (
        <p className="mb-5 rounded-xl border border-rule bg-paper p-3 text-sm text-graphite">
          <strong className="text-ink">Prueba en pausa.</strong> {TRIAL_PAUSED_MESSAGE}
        </p>
      ) : null}
      <SignupForm initialPlan={plan?.id} />
    </Sheet>
  )
}

function SignupPageFallback() {
  return (
    <Sheet title="Comenzar con MarchaSolo" intro="Sin costo y sin tarjeta. Identificar qué conviene mejorar; si aún no está definido, es posible descubrir oportunidades durante el proceso." story="signup">
      <div className="h-96" aria-busy="true" />
    </Sheet>
  )
}

function SignupFooter() {
  return (
    <>
      ¿Ya existe una cuenta?{" "}
      <Link href="/entrar" className="text-link underline underline-offset-4">
        Entrar
      </Link>
    </>
  )
}
