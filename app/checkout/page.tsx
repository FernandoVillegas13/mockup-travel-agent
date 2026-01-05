"use client"

import type React from "react"

import { useState, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { CreditCard, Lock } from "lucide-react"

function CheckoutForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const destination = searchParams.get("destination") || "Argentina"
  const price = searchParams.get("price") || "0"
  const [isProcessing, setIsProcessing] = useState(false)

  const [formData, setFormData] = useState({
    fullName: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    
    // Simular procesamiento de pago
    setTimeout(() => {
      router.push(`/success?destination=${encodeURIComponent(destination)}&price=${price}`)
    }, 3000)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  if (isProcessing) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <header className="border-b border-border bg-card px-6 py-4">
          <h1 className="text-2xl font-semibold text-foreground">Procesando Pago</h1>
          <p className="text-sm text-muted-foreground">Por favor espera un momento</p>
        </header>

        <div className="flex-1 flex items-center justify-center px-6">
          <div className="text-center space-y-6 animate-in fade-in zoom-in duration-500">
            <div className="relative w-24 h-24 mx-auto">
              <div className="absolute inset-0 border-4 border-muted rounded-full"></div>
              <div className="absolute inset-0 border-4 border-foreground border-t-transparent rounded-full animate-spin"></div>
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-foreground">Procesando tu pago...</h2>
              <p className="text-muted-foreground">Estamos confirmando tu reserva de forma segura</p>
              <div className="flex justify-center gap-1 mt-4">
                <span className="w-2 h-2 bg-foreground rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-2 h-2 bg-foreground rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-2 h-2 bg-foreground rounded-full animate-bounce"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="border-b border-border bg-card px-6 py-4 animate-in fade-in slide-in-from-top duration-500">
        <h1 className="text-2xl font-semibold text-foreground">Checkout</h1>
        <p className="text-sm text-muted-foreground">Completa tu reserva de vuelo</p>
      </header>

      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-lg space-y-6 animate-in fade-in slide-in-from-bottom duration-500">
          <Card className="p-6 bg-muted/20 border-border shadow-lg">
            <div className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">Resumen de compra</h2>
              <div className="flex justify-between text-sm py-2 border-b border-border/50">
                <span className="text-muted-foreground">Destino</span>
                <span className="font-semibold text-foreground">{destination}</span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-muted-foreground">Total</span>
                <span className="text-3xl font-bold text-foreground">USD {price}</span>
              </div>
            </div>
          </Card>

          <Card className="p-6 border shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex items-center gap-2 mb-6">
                <div className="p-2 bg-foreground/5 rounded-lg">
                  <CreditCard className="w-5 h-5 text-foreground" />
                </div>
                <h2 className="text-lg font-bold text-foreground">Información de pago</h2>
              </div>

              <div className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="fullName" className="text-foreground font-medium">Nombre completo</Label>
                  <Input
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Juan Pérez"
                    className="h-11 border-border/50 focus:border-foreground"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cardNumber" className="text-foreground font-medium">Número de tarjeta</Label>
                  <Input
                    id="cardNumber"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    placeholder="1234 5678 9012 3456"
                    className="h-11 border-border/50 focus:border-foreground"
                    maxLength={19}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="expiryDate" className="text-foreground font-medium">Fecha de expiración</Label>
                    <Input
                      id="expiryDate"
                      name="expiryDate"
                      value={formData.expiryDate}
                      onChange={handleInputChange}
                      placeholder="MM/AA"
                      className="h-11 border-border/50 focus:border-foreground"
                      maxLength={5}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cvv" className="text-foreground font-medium">CVV</Label>
                    <Input
                      id="cvv"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleInputChange}
                      placeholder="123"
                      className="h-11 border-border/50 focus:border-foreground"
                      maxLength={4}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2 pb-2">
                <Lock className="w-3 h-3" />
                <span>Tu información está protegida y segura con encriptación SSL</span>
              </div>

              <Button type="submit" className="w-full h-12 text-base font-bold hover:bg-foreground/90 transition-all" size="lg">
                Confirmar y Pagar USD {price}
              </Button>
            </form>
          </Card>

          <Button variant="ghost" onClick={() => router.back()} className="w-full hover:bg-muted/50">
            ← Volver atrás
          </Button>
        </div>
      </div>
    </div>
  )
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={null}>
      <CheckoutForm />
    </Suspense>
  )
}
