"use client"

import { Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

function SuccessContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const destination = searchParams.get("destination") || "Argentina"
  const price = searchParams.get("price") || "0"

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="border-b border-border bg-card px-6 py-4 animate-in fade-in slide-in-from-top duration-500">
        <h1 className="text-2xl font-bold text-foreground">Agente de Viajes AI</h1>
        <p className="text-sm text-muted-foreground">Confirmación de reserva</p>
      </header>

      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <Card className="max-w-md w-full p-8 text-center space-y-6 border shadow-2xl animate-in fade-in zoom-in duration-700">
          <div className="flex justify-center animate-in zoom-in duration-500 delay-200">
            <div className="rounded-full bg-foreground/5 p-6">
              <CheckCircle className="w-20 h-20 text-foreground animate-in zoom-in duration-300 delay-300" strokeWidth={1.5} />
            </div>
          </div>

          <div className="space-y-3 animate-in fade-in slide-in-from-bottom duration-500 delay-300">
            <h2 className="text-3xl font-bold text-foreground">¡Reserva confirmada!</h2>
            <p className="text-muted-foreground leading-relaxed text-base">
              Tu compra ha sido procesada exitosamente. Recibirás un correo electrónico con todos los detalles de tu viaje y los documentos necesarios.
            </p>
          </div>

          <div className="bg-muted/20 rounded-xl p-6 space-y-4 border border-border/50 animate-in fade-in slide-in-from-bottom duration-500 delay-400">
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wide">Resumen de tu reserva</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center py-2 border-b border-border/30">
                <span className="text-muted-foreground">Destino</span>
                <span className="font-bold text-foreground text-base">{destination}</span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-muted-foreground">Total pagado</span>
                <span className="font-bold text-foreground text-xl">USD {price}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 space-y-3 animate-in fade-in slide-in-from-bottom duration-500 delay-500">
            <Button onClick={() => router.push("/")} className="w-full h-12 text-base font-bold hover:bg-foreground/90 hover:scale-105 transition-all" size="lg">
              Volver al inicio
            </Button>
            <p className="text-xs text-muted-foreground">
              ✈️ ¡Prepárate para una experiencia inolvidable!
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default function SuccessPage() {
  return (
    <Suspense fallback={null}>
      <SuccessContent />
    </Suspense>
  )
}
