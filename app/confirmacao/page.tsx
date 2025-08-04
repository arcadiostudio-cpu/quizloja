"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Copy, Camera, Instagram, MessageCircle, Smartphone, AlertTriangle } from "lucide-react"
import Link from "next/link"

export default function ConfirmacaoPage() {
  const [leadData, setLeadData] = useState<any>(null)
  const [copied, setCopied] = useState(false)
  const promoCode = "PAI2025"

  useEffect(() => {
    const data = localStorage.getItem("leadData")
    if (data) {
      setLeadData(JSON.parse(data))
    }
  }, [])

  const copyCode = () => {
    navigator.clipboard.writeText(promoCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const whatsappMessage = `Olá! Acabei de fazer o quiz "Meu Pai, Meu Universo" e quero aproveitar minha oferta especial com o código ${promoCode}. Também quero retirar meu brinde exclusivo! 🎁`
  const whatsappUrl = `https://wa.me/5545999352146?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 px-4 py-6">
      <div className="max-w-md mx-auto">
        {/* Header com logo e frase especial */}
        <div className="text-center mb-6">
          <div className="flex justify-center mb-4">
            <img
              src="/logo-planet-center.png"
              alt="Planet Center Logo"
              className="w-16 h-16 md:w-20 md:h-20 object-contain"
            />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 leading-tight">
            💜 Meu Pai, Meu Universo – Descubra o Presente Ideal! 💜
          </h1>
          <p className="text-sm text-gray-600 mt-2 font-medium">@planet_center_</p>
        </div>

        {/* Success Message */}
        <Card className="shadow-2xl border-0 mb-4">
          <CardHeader className="text-center pb-4">
            <div className="flex justify-center mb-4">
              <CheckCircle className="w-12 h-12 text-green-500" />
            </div>
            <CardTitle className="text-xl md:text-2xl text-gray-800 mb-2">
              🎉 Parabéns, {leadData?.name || "Cliente"}!
            </CardTitle>
            <p className="text-base text-gray-600">Sua oferta especial foi garantida!</p>
          </CardHeader>
        </Card>

        {/* Promo Code */}
        <Card className="shadow-xl border-0 mb-4">
          <CardContent className="p-4">
            <div className="bg-gradient-to-r from-orange-400 to-red-500 text-white rounded-lg p-4 text-center">
              <h3 className="text-lg font-bold mb-2">💥 Seu Código Promocional</h3>
              <div className="bg-white text-gray-800 rounded-lg p-3 mb-3">
                <div className="text-2xl font-bold tracking-wider">{promoCode}</div>
              </div>
              <Button
                onClick={copyCode}
                variant="secondary"
                className="bg-white text-orange-600 hover:bg-gray-100 w-full"
                size="sm"
              >
                <Copy className="w-4 h-4 mr-2" />
                {copied ? "Copiado!" : "Copiar Código"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Instagram Instructions - DESTAQUE */}
        <Card className="shadow-xl border-0 mb-4 border-2 border-pink-300">
          <CardContent className="p-4">
            <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg p-4 text-center">
              <div className="flex items-center justify-center gap-2 mb-3">
                <Camera className="w-6 h-6" />
                <h3 className="text-lg font-bold">🎁 COMO GANHAR SEU BRINDE</h3>
              </div>

              <div className="bg-white text-gray-800 rounded-lg p-4 mb-4">
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <Smartphone className="w-5 h-5 text-pink-600 mt-0.5 flex-shrink-0" />
                    <div className="text-left">
                      <p className="font-semibold text-pink-800">1. Tire um print desta tela</p>
                      <p className="text-gray-600 text-xs">
                        📱 <strong>IMPORTANTE:</strong> Capture desde o topo onde aparece "💜 Meu Pai, Meu Universo"
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <Instagram className="w-5 h-5 text-pink-600 mt-0.5 flex-shrink-0" />
                    <div className="text-left">
                      <p className="font-semibold text-pink-800">2. Poste no seu Stories</p>
                      <p className="text-gray-600 text-xs">
                        Marque <span className="font-bold text-pink-700">@planet_center_</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <MessageCircle className="w-5 h-5 text-pink-600 mt-0.5 flex-shrink-0" />
                    <div className="text-left">
                      <p className="font-semibold text-pink-800">3. Venha retirar seu brinde</p>
                      <p className="text-gray-600 text-xs">Mostre o post na loja ou pelo WhatsApp</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-300 text-yellow-800 rounded-lg p-3 mb-3">
                <p className="text-sm font-bold">
                  📱 Não esqueça de marcar: <span className="text-lg">@planet_center_</span>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Instrução especial sobre o print */}
        <Card className="shadow-lg border-0 mb-4 border-2 border-yellow-400">
          <CardContent className="p-4">
            <div className="bg-yellow-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
                <h4 className="font-bold text-yellow-800">📸 ATENÇÃO PARA O PRINT!</h4>
              </div>
              <div className="text-yellow-800 text-sm space-y-2">
                <p>
                  <strong>✅ Print correto:</strong> Deve aparecer no topo da tela a frase{" "}
                  <span className="font-bold">"💜 Meu Pai, Meu Universo – Descubra o Presente Ideal! 💜"</span>
                </p>
                <p>
                  <strong>📱 Dica:</strong> Role a tela para cima e capture desde o início da página
                </p>
                <p>
                  <strong>🎁 Importante:</strong> Sem o print completo, não conseguimos liberar o brinde
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3 mb-4">
          <a href="https://instagram.com/planet_center_" target="_blank" rel="noopener noreferrer" className="block">
            <Button className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold py-4 text-base">
              <Instagram className="w-5 h-5 mr-2" />
              Seguir @planet_center_ no Instagram
            </Button>
          </a>

          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="block">
            <Button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 text-base">
              <MessageCircle className="w-5 h-5 mr-2" />
              Falar no WhatsApp
            </Button>
          </a>

          <Link href="/">
            
          </Link>
        </div>

        {/* Important Info */}
        <Card className="shadow-lg border-0 mb-4">
          <CardContent className="p-4">
            <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4">
              <h4 className="font-bold text-yellow-800 mb-2 text-center">⚠️ IMPORTANTE</h4>
              <div className="text-yellow-800 text-sm space-y-1">
                <p>
                  • <strong>Print obrigatório:</strong> Desde o topo com "Meu Pai, Meu Universo"
                </p>
                <p>
                  • <strong>Marque no Stories:</strong> @planet_center_
                </p>
                <p>
                  • <strong>Brinde garantido:</strong> Válido até 9 de agosto
                </p>
                <p>
                  • <strong>Desconto:</strong> Use o código PAI2025
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center text-gray-500 text-sm">
          <div className="flex justify-center mb-2">
            <img src="/logo-planet-center.png" alt="Planet Center" className="w-8 h-8 object-contain opacity-70" />
          </div>
          <p>✅ Siga os passos e ganhe seu brinde! 🎁</p>
          <p className="mt-1">💜 @planet_center_ - Seu pai merece o melhor!</p>
        </div>
      </div>
    </div>
  )
}
