import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Gift, Heart, Clock } from "lucide-react"

export default function BoasVindasPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Gift className="w-4 h-4" />
              Dia dos Pais 2025
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">🎯 Qual é o Tipo do Seu Pai?</h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-blue-600 mb-6">
              Descubra o Presente Perfeito e Ganhe um Brinde!
            </h2>
            <p className="text-lg text-gray-600 mb-2">
              Responda um quiz rápido e ganhe um brinde exclusivo na compra do presente ideal do seu pai.
            </p>
            <div className="flex items-center justify-center gap-2 text-green-600 font-medium">
              <Clock className="w-5 h-5" />💬 Leva menos de 1 minuto!
            </div>
          </div>

          {/* Main Card */}
          <Card className="max-w-2xl mx-auto shadow-2xl border-0">
            <CardContent className="p-8 text-center">
              <div className="mb-6">
                <div className="text-6xl mb-4">🎁</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Como funciona:</h3>
                <div className="space-y-3 text-left">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                      1
                    </div>
                    <span className="text-gray-700">Responda 5 perguntas rápidas sobre seu pai</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                      2
                    </div>
                    <span className="text-gray-700">Receba uma recomendação personalizada</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                      3
                    </div>
                    <span className="text-gray-700">Ganhe desconto + brinde surpresa!</span>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-center gap-2 text-yellow-800">
                  <Heart className="w-5 h-5" />
                  <span className="font-medium">Oferta Especial + Brinde Exclusivo!</span>
                </div>
              </div>

              <Link href="/quiz">
                <Button size="lg" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 text-lg">
                  🟢 Começar o Quiz
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Trust indicators */}
          <div className="text-center mt-8 text-gray-500 text-sm">
            <p>✅ Sem spam • ✅ Dados seguros • ✅ Brinde garantido</p>
          </div>
        </div>
      </div>
    </div>
  )
}
