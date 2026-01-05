"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Send, Plane, User, MapPin, Heart, Calendar, Globe, Briefcase, Camera, Mountain, Coffee, Menu, X } from "lucide-react"
import { useRouter } from "next/navigation"

interface Message {
  id: string
  text: string
  sender: "user" | "bot"
  flights?: Flight[]
  itinerary?: string
  destination?: string
}

interface Flight {
  destination: string
  country: string
  price: number
  departureDate: string
  returnDate: string
  duration: string
  airline: string
  passengers: number
  baggage: string
  stops: string
  flightClass: string
  departure: string
  arrival: string
}

const ARGENTINA_FLIGHTS: Flight[] = [
  {
    destination: "Buenos Aires",
    country: "Argentina",
    price: 850,
    departureDate: "10/08/2025",
    returnDate: "20/08/2025",
    duration: "9h 30m",
    airline: "Aerolíneas Argentinas",
    passengers: 2,
    baggage: "23kg por persona",
    stops: "Directo",
    flightClass: "Economy Plus",
    departure: "JFK 14:30",
    arrival: "EZE 23:00",
  },
  {
    destination: "Córdoba",
    country: "Argentina",
    price: 720,
    departureDate: "12/08/2025",
    returnDate: "22/08/2025",
    duration: "8h 45m",
    airline: "LATAM Airlines",
    passengers: 2,
    baggage: "23kg por persona",
    stops: "1 escala en Lima",
    flightClass: "Economy",
    departure: "JFK 10:15",
    arrival: "COR 19:00",
  },
  {
    destination: "Mendoza",
    country: "Argentina",
    price: 680,
    departureDate: "15/08/2025",
    returnDate: "25/08/2025",
    duration: "9h 15m",
    airline: "Flybondi",
    passengers: 2,
    baggage: "20kg por persona",
    stops: "1 escala en Santiago",
    flightClass: "Economy",
    departure: "JFK 08:45",
    arrival: "MDZ 18:00",
  },
]

const FRANCE_FLIGHTS: Flight[] = [
  {
    destination: "París",
    country: "Francia",
    price: 920,
    departureDate: "15/08/2025",
    returnDate: "25/08/2025",
    duration: "7h 30m",
    airline: "Air France",
    passengers: 2,
    baggage: "23kg por persona",
    stops: "Directo",
    flightClass: "Economy Premium",
    departure: "JFK 20:00",
    arrival: "CDG 09:30+1",
  },
  {
    destination: "Niza",
    country: "Francia",
    price: 780,
    departureDate: "18/08/2025",
    returnDate: "28/08/2025",
    duration: "8h 15m",
    airline: "Delta Airlines",
    passengers: 2,
    baggage: "23kg por persona",
    stops: "1 escala en París",
    flightClass: "Economy",
    departure: "JFK 18:45",
    arrival: "NCE 11:00+1",
  },
  {
    destination: "Lyon",
    country: "Francia",
    price: 850,
    departureDate: "20/08/2025",
    returnDate: "30/08/2025",
    duration: "8h 00m",
    airline: "United Airlines",
    passengers: 2,
    baggage: "23kg por persona",
    stops: "Directo",
    flightClass: "Economy Plus",
    departure: "JFK 19:30",
    arrival: "LYS 08:30+1",
  },
]

export default function ChatbotPage() {
  const router = useRouter()
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "¡Hola! Soy tu asistente de viajes inteligente. ¿En qué puedo ayudarte hoy?",
      sender: "bot",
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
    }

    setMessages((prev) => [...prev, userMessage])
    const userInput = input.toLowerCase()
    setInput("")
    setIsTyping(true)

    setTimeout(() => {
      let flights = ARGENTINA_FLIGHTS
      let destination = "Argentina"
      let responseText = "¡Perfecto! He analizado exhaustivamente las mejores opciones de vuelos para tu viaje a Argentina, considerando factores como el precio, la comodidad, las fechas disponibles y las aerolíneas más confiables.\n\nBasándome en tus preferencias de viaje, he seleccionado tres opciones excepcionales que se ajustan a diferentes necesidades:\n\n✈️ Buenos Aires es ideal si buscas la experiencia más completa de la cultura argentina, con sus barrios históricos, tango, y vida nocturna vibrante. Esta opción con Aerolíneas Argentinas ofrece horarios directos y la mejor relación calidad-precio para un viaje de 10 días.\n\n✈️ Córdoba te ofrece una combinación perfecta entre ciudad colonial y naturaleza, con acceso a las sierras. Es una excelente opción intermedia con LATAM Airlines, conocida por su puntualidad y servicio de calidad. El precio es muy competitivo considerando las fechas.\n\n✈️ Mendoza es la opción perfecta si te apasiona el enoturismo y la aventura en la Cordillera de los Andes. Con Flybondi obtienes el mejor precio, ideal para maximizar tu presupuesto en experiencias locales como catas de vino y excursiones.\n\nCada vuelo incluye equipaje de mano y facturado, asientos asignables, y la flexibilidad de cambiar fechas con pequeñas tarifas adicionales. Te recomiendo reservar pronto ya que estas fechas de agosto son muy populares."
      let itinerary = "📍 ITINERARIO SUGERIDO (10 días):\n\n🌅 Días 1-2: Llegada y adaptación. City tour completo por los barrios históricos y emblemáticos. Noche de tango en vivo.\n\n🍷 Días 3-4: Experiencia gastronómica profunda: clases de cocina, visita a mercados locales, cata de vinos Malbec en bodegas boutique, y asado tradicional con parrillero experto.\n\n🏔️ Días 5-7: Excursiones a paisajes naturales cercanos: trekking en reservas, avistamiento de fauna local, y experiencias de turismo rural.\n\n🎨 Días 8-9: Inmersión cultural: museos de arte, galerías locales, compras de artesanías auténticas, y clases de baile.\n\n✈️ Día 10: Último recorrido por tus lugares favoritos y vuelo de regreso."

      // Detectar si pregunta por Francia
      if (userInput.includes("francia") || userInput.includes("paris") || userInput.includes("french")) {
        flights = FRANCE_FLIGHTS
        destination = "Francia"
        responseText = "¡Excelente elección! He preparado las mejores opciones de vuelos para tu viaje a Francia, el país del arte, la gastronomía y la elegancia.\n\nConsiderando tu perfil de viajero cultural y tus preferencias por destinos históricos, estas son las opciones ideales:\n\n🗼 París es el destino perfecto para los amantes del arte y la cultura. Con Air France en vuelo directo, tendrás la experiencia más cómoda. Visita el Louvre, la Torre Eiffel, y disfruta de la auténtica cocina francesa en bistros tradicionales.\n\n🌊 Niza te ofrece la belleza de la Riviera Francesa con su clima mediterráneo, playas espectaculares y la proximidad a Mónaco y Cannes. Delta Airlines ofrece una excelente combinación de precio y servicio.\n\n🍷 Lyon es la capital gastronómica de Francia, perfecta para los amantes de la buena comida. Con United Airlines en vuelo directo, podrás explorar sus famosos 'bouchons' y viñedos cercanos.\n\nTodos los vuelos incluyen equipaje completo, entretenimiento a bordo, y comidas. ¡Francia te espera!"
        itinerary = "📍 ITINERARIO SUGERIDO (10 días):\n\n🗼 Días 1-3: París - Llegada y exploración de monumentos icónicos: Torre Eiffel, Louvre, Notre-Dame, Arco del Triunfo. Paseo nocturno por el Sena.\n\n🍷 Días 4-5: Valle del Loira - Excursión a castillos históricos, cata de vinos en bodegas locales, y gastronomía regional.\n\n🎨 Días 6-7: Normandía - Playas del desembarco, Mont Saint-Michel, y pueblos costeros pintorescos.\n\n🏛️ Días 8-9: Sur de Francia - Provenza o Riviera Francesa, campos de lavanda, mercados locales, y playas mediterráneas.\n\n✈️ Día 10: Regreso a París para últimas compras y vuelo de retorno."
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: "bot",
        flights: flights,
        itinerary: itinerary,
        destination: destination,
      }
      setMessages((prev) => [...prev, botMessage])
      setIsTyping(false)
    }, 2000)
  }

  const handleBuyFlight = (flight: Flight) => {
    router.push(`/checkout?destination=${encodeURIComponent(flight.destination)}&price=${flight.price}`)
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-80' : 'w-0'} transition-all duration-300 border-r border-border bg-card overflow-hidden`}>
        <div className="p-6 space-y-6 animate-in fade-in slide-in-from-left duration-500">
          {/* Header del Sidebar */}
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-foreground">Mi Perfil</h2>
            <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(false)} className="lg:hidden">
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Perfil del Usuario */}
          <Card className="p-5 space-y-4 border shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-foreground/10 flex items-center justify-center">
                <User className="w-8 h-8 text-foreground" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">María González</h3>
                <p className="text-xs text-muted-foreground">Viajera frecuente</p>
                <div className="flex items-center gap-1 mt-1">
                  <MapPin className="w-3 h-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Nueva York, USA</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-border/50 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Viajes realizados</span>
                <span className="font-bold text-foreground">23</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Países visitados</span>
                <span className="font-bold text-foreground">12</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Próximo viaje</span>
                <span className="font-bold text-foreground">Agosto</span>
              </div>
            </div>
          </Card>

          {/* Preferencias de Viaje */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wide">Preferencias de Viaje</h3>
            
            <Card className="p-4 space-y-3 border shadow-sm">
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-foreground" />
                <span className="text-sm font-medium text-foreground">Intereses</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-foreground/5 rounded-full text-xs text-foreground border border-border/50">🎨 Cultura</span>
                <span className="px-3 py-1 bg-foreground/5 rounded-full text-xs text-foreground border border-border/50">🍷 Gastronomía</span>
                <span className="px-3 py-1 bg-foreground/5 rounded-full text-xs text-foreground border border-border/50">🏛️ Historia</span>
                <span className="px-3 py-1 bg-foreground/5 rounded-full text-xs text-foreground border border-border/50">📸 Fotografía</span>
              </div>
            </Card>

            <Card className="p-4 space-y-3 border shadow-sm">
              <div className="flex items-center gap-2">
                <Plane className="w-4 h-4 text-foreground" />
                <span className="text-sm font-medium text-foreground">Clase preferida</span>
              </div>
              <p className="text-sm text-muted-foreground">Economy Plus / Premium</p>
            </Card>

            <Card className="p-4 space-y-3 border shadow-sm">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-foreground" />
                <span className="text-sm font-medium text-foreground">Época del año</span>
              </div>
              <p className="text-sm text-muted-foreground">Verano (Julio - Septiembre)</p>
            </Card>

            <Card className="p-4 space-y-3 border shadow-sm">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-foreground" />
                <span className="text-sm font-medium text-foreground">Destinos favoritos</span>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">• Europa del Sur</p>
                <p className="text-sm text-muted-foreground">• América Latina</p>
                <p className="text-sm text-muted-foreground">• Asia del Sudeste</p>
              </div>
            </Card>

            <Card className="p-4 space-y-3 border shadow-sm">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-foreground" />
                <span className="text-sm font-medium text-foreground">Tipo de viaje</span>
              </div>
              <p className="text-sm text-muted-foreground">Pareja • Turismo cultural</p>
            </Card>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="border-b border-border bg-card px-6 py-4 flex items-center gap-3 animate-in fade-in slide-in-from-top duration-500">
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)} className="hover:bg-foreground/5">
            <Menu className="w-5 h-5" />
          </Button>
          <div className="w-10 h-10 rounded-full bg-foreground flex items-center justify-center text-background font-bold text-sm animate-in zoom-in duration-300">
            AI
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Agente de Viajes AI</h1>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-foreground animate-pulse" /> En línea ahora
            </p>
          </div>
        </header>

      <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
            <div className={`${message.sender === "user" ? "max-w-2xl" : "w-full"}`}>
              <div
                className={`px-5 py-4 rounded-2xl ${
                  message.sender === "user"
                    ? "bg-foreground text-background rounded-tr-none shadow-lg"
                    : "bg-card border border-border text-card-foreground rounded-tl-none shadow-sm"
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
                {message.itinerary && (
                  <div className="mt-4 p-4 bg-muted/30 rounded-xl border border-border/50 text-xs">
                    <p className="font-bold mb-2 text-foreground text-sm">{message.itinerary.split(':')[0]}:</p>
                    <p className="text-muted-foreground leading-relaxed">{message.itinerary.split(':').slice(1).join(':')}</p>
                  </div>
                )}
              </div>

              {message.flights && (
                <div className="space-y-3 mt-6 w-full">
                  {message.flights.map((flight, index) => (
                    <Card
                      key={index}
                      className="p-6 space-y-5 hover:shadow-xl transition-all duration-300 border hover:border-foreground/20 bg-card group animate-in fade-in slide-in-from-bottom-4"
                      style={{ animationDelay: `${index * 150}ms` }}
                    >
                      {/* Header de la tarjeta */}
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-3 bg-foreground/5 rounded-xl group-hover:bg-foreground/10 transition-colors">
                            <Plane className="w-6 h-6 text-foreground" />
                          </div>
                          <div>
                            <h3 className="font-bold text-xl text-foreground">{flight.destination}</h3>
                            <p className="text-sm text-muted-foreground">{flight.country}</p>
                            <p className="text-xs text-muted-foreground mt-1">{flight.airline}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-3xl font-bold text-foreground">${flight.price}</p>
                          <p className="text-xs text-muted-foreground">USD por persona</p>
                          <p className="text-xs text-muted-foreground mt-1">{flight.passengers} pasajeros</p>
                        </div>
                      </div>

                      {/* Detalles del vuelo */}
                      <div className="grid grid-cols-2 gap-4 border-t border-b border-border/50 py-4">
                        <div className="space-y-1">
                          <span className="text-muted-foreground text-xs uppercase tracking-wide flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> Salida
                          </span>
                          <p className="text-foreground font-semibold">{flight.departureDate}</p>
                          <p className="text-xs text-muted-foreground">{flight.departure}</p>
                        </div>
                        <div className="space-y-1">
                          <span className="text-muted-foreground text-xs uppercase tracking-wide flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> Regreso
                          </span>
                          <p className="text-foreground font-semibold">{flight.returnDate}</p>
                          <p className="text-xs text-muted-foreground">{flight.arrival}</p>
                        </div>
                      </div>

                      {/* Información adicional en grid */}
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="space-y-1">
                          <span className="text-muted-foreground text-xs uppercase tracking-wide">⏱️ Duración</span>
                          <p className="text-foreground font-medium text-sm">{flight.duration}</p>
                        </div>
                        <div className="space-y-1">
                          <span className="text-muted-foreground text-xs uppercase tracking-wide">🎫 Clase</span>
                          <p className="text-foreground font-medium text-sm">{flight.flightClass}</p>
                        </div>
                        <div className="space-y-1">
                          <span className="text-muted-foreground text-xs uppercase tracking-wide">🧳 Equipaje</span>
                          <p className="text-foreground font-medium text-sm">{flight.baggage}</p>
                        </div>
                        <div className="space-y-1">
                          <span className="text-muted-foreground text-xs uppercase tracking-wide">✈️ Escalas</span>
                          <p className="text-foreground font-medium text-sm">{flight.stops}</p>
                        </div>
                      </div>

                      {/* Beneficios incluidos */}
                      <div className="bg-muted/20 rounded-lg p-4 space-y-2">
                        <p className="text-xs font-bold text-foreground uppercase tracking-wide">Incluye:</p>
                        <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">✓ Equipaje de mano</div>
                          <div className="flex items-center gap-1">✓ Comidas a bordo</div>
                          <div className="flex items-center gap-1">✓ Selección de asiento</div>
                          <div className="flex items-center gap-1">✓ Entretenimiento</div>
                        </div>
                      </div>

                      {/* Precio total */}
                      <div className="flex items-center justify-between pt-3 border-t border-border/50">
                        <div>
                          <p className="text-sm text-muted-foreground">Precio total ({flight.passengers} personas)</p>
                          <p className="text-2xl font-bold text-foreground">${flight.price * flight.passengers} USD</p>
                        </div>
                        <Button 
                          onClick={() => handleBuyFlight(flight)} 
                          className="px-8 h-12 text-base font-bold hover:bg-foreground/90 hover:scale-105 transition-all" 
                          size="lg"
                        >
                          Reservar ahora →
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-muted/50 px-4 py-3 rounded-2xl rounded-tl-none border border-border flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-muted-foreground/60 rounded-full animate-bounce [animation-delay:-0.3s]" />
              <span className="w-1.5 h-1.5 bg-muted-foreground/60 rounded-full animate-bounce [animation-delay:-0.15s]" />
              <span className="w-1.5 h-1.5 bg-muted-foreground/60 rounded-full animate-bounce" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="border-t border-border bg-card px-8 py-4 animate-in fade-in slide-in-from-bottom duration-500">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleSend()
          }}
          className="flex gap-3"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Escribe tu pregunta sobre viajes..."
            className="flex-1 h-12 border-border/50 focus:border-foreground transition-all"
          />
          <Button type="submit" size="icon" className="h-12 w-12 hover:scale-105 transition-transform">
            <Send className="w-5 h-5" />
            <span className="sr-only">Enviar mensaje</span>
          </Button>
        </form>
      </div>
      </div>
    </div>
  )
}
