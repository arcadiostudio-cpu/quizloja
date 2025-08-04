"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Gift, Sparkles, Heart, ArrowRight } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header com Logo */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <img
                src="/logo-planet-center.png"
                alt="Planet Center Logo"
                className="w-16 h-16 md:w-20 md:h-20 object-contain"
              />
            </div>
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              Parceria Especial - Dia dos Pais 2025
            </div>
          </div>

          {/* Main Card */}
          <Card className="max-w-3xl mx-auto shadow-2xl border-0 overflow-hidden">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-white text-center">
              <div className="text-6xl mb-4">🤯</div>
              <h1 className="text-2xl md:text-3xl font-bold mb-2">
                Não acredito que você se juntou com a Planet Center pra criar um quiz e descobrir o presente perfeito de
                Dia dos Pais!
              </h1>
            </div>

            <CardContent className="p-8 text-center">
              <div className="mb-6">
                <div className="text-5xl mb-4">🎁</div>
                <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                  Agora todo mundo pode saber o presente ideal e ainda ganhar um brinde exclusivo!
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  Responda 5 perguntas rápidas e descubra qual presente combina mais com o seu pai.
                </p>
              </div>

              <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-center gap-2 text-yellow-800">
                  <Heart className="w-5 h-5" />
                  <span className="font-medium">Quiz rápido + Presente certeiro + Brinde exclusivo!</span>
                </div>
              </div>

              <Link href="/quiz">
                <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-6 text-xl shadow-lg transform hover:scale-105 transition-all duration-200"
                >
                  <span className="mr-2">🟢</span>
                  Fazer o quiz agora
                  <ArrowRight className="w-6 h-6 ml-2" />
                </Button>
              </Link>

              <div className="flex items-center justify-center gap-4 text-sm text-gray-500 mt-4">
                <div className="flex items-center gap-1">
                  <Gift className="w-4 h-4" />
                  <span>Brinde garantido</span>
                </div>
                <div className="flex items-center gap-1">
                  <Sparkles className="w-4 h-4" />
                  <span>100% gratuito</span>
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="w-4 h-4" />
                  <span>Sem spam</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Footer */}
          <div className="text-center mt-8 text-gray-500 text-sm">
            <div className="flex justify-center items-center gap-2 mb-2">
              <img src="/logo-planet-center.png" alt="Planet Center" className="w-6 h-6 object-contain opacity-70" />
              <span>Uma parceria especial da Planet Center</span>
            </div>
            <p>💜 Seu pai merece o melhor presente!</p>
          </div>
        </div>
      </div>
    </div>
  )
}
