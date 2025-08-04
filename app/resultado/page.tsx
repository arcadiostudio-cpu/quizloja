"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Gift, Phone, User, Edit3, Heart } from "lucide-react"
import { CountdownTimer } from "@/components/countdown-timer"

export default function ResultadoPage() {
  const [resultType, setResultType] = useState<string>("")
  const [name, setName] = useState("")
  const [whatsapp, setWhatsapp] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()

  const resultTypes = {
    conectado: {
      title: "Pai Conectado",
      emoji: "📱",
      description: "Seu pai ama tecnologia e está sempre conectado!",
      product: "CANECA PERSONALIZADA TECH",
      discount: "22% OFF",
      message:
        "Temos o presente perfeito pra ele: Uma caneca personalizada com frases tech e design moderno! Ideal para o pai que ama tecnologia e está sempre conectado. E o melhor: você ainda ganha um brinde surpresa exclusivo na hora da compra!",
      canecaPersonalization: {
        style: "Tech & Digital",
        phrases: ["Pai.exe funcionando perfeitamente", "Melhor pai do servidor", "Carregando amor... 100%"],
        design: "Design com elementos tecnológicos, ícones de wifi, bateria e coração digital",
      },
    },
    pratico: {
      title: "Pai Prático",
      emoji: "🔧",
      description: "Seu pai é do tipo que resolve tudo e ama praticidade!",
      product: "CANECA PERSONALIZADA PRÁTICA",
      discount: "22% OFF",
      message:
        "Temos o presente perfeito pra ele: Uma caneca personalizada com frases práticas e design funcional! Ideal para o pai que resolve tudo e ama praticidade. E o melhor: você ainda ganha um brinde surpresa exclusivo na hora da compra!",
      canecaPersonalization: {
        style: "Prático & Funcional",
        phrases: [
          "Pai que resolve tudo",
          "Ferramenta mais importante: seu amor",
          "Pai que constrói sonhos e conserta sorrisos",
        ],
        design: "Design com ferramentas, chaves inglesas e elementos práticos",
      },
    },
    estiloso: {
      title: "Pai Estiloso",
      emoji: "😎",
      description: "Seu pai tem estilo e gosta de estar sempre bem apresentado!",
      product: "CANECA PERSONALIZADA ELEGANTE",
      discount: "22% OFF",
      message:
        "Temos o presente perfeito pra ele: Uma caneca personalizada com design elegante e frases sofisticadas! Ideal para o pai que tem estilo e gosta de estar sempre bem apresentado. E o melhor: você ainda ganha um brinde surpresa exclusivo na hora da compra!",
      canecaPersonalization: {
        style: "Elegante & Sofisticado",
        phrases: ["Pai com classe e estilo", "Elegância é hereditária", "Meu pai, meu exemplo de estilo"],
        design: "Design sofisticado com elementos clássicos, gravata e detalhes elegantes",
      },
    },
    ativo: {
      title: "Pai Ativo",
      emoji: "🏃‍♂️",
      description: "Seu pai ama se exercitar e cuidar da saúde!",
      product: "CANECA PERSONALIZADA ESPORTIVA",
      discount: "22% OFF",
      message:
        "Temos o presente perfeito pra ele: Uma caneca personalizada com design esportivo e frases motivacionais! Ideal para o pai que ama se exercitar e cuidar da saúde. E o melhor: você ainda ganha um brinde surpresa exclusivo na hora da compra!",
      canecaPersonalization: {
        style: "Esportivo & Motivacional",
        phrases: ["Pai campeão da vida", "Energia infinita, amor infinito", "Meu herói, meu atleta"],
        design: "Design esportivo com elementos fitness, halteres e símbolos de energia",
      },
    },
  }

  // Dicas de frases para personalização
  const frasesGerais = [
    "Meu pai, meu herói",
    "Melhor pai do mundo",
    "Você é minha inspiração",
    "Paizão do meu coração",
    "Você é meu super-herói",
    "Meu pai, meu orgulho",
    "Feliz Dia dos Pais!",
    "Meu pai, meu amigo",
    "Você é único, pai!",
    "Pai: amor incondicional",
  ]

  useEffect(() => {
    const result = localStorage.getItem("quizResult")
    if (result && result in resultTypes) {
      setResultType(result)
    } else {
      setResultType("conectado")
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !whatsapp) return

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Store lead data
    localStorage.setItem("leadData", JSON.stringify({ name, whatsapp, resultType }))

    router.push("/confirmacao")
  }

  if (!resultType) {
    return <div>Carregando...</div>
  }

  const result = resultTypes[resultType as keyof typeof resultTypes]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Countdown Timer */}
          <CountdownTimer />

          {/* Result Card */}
          <Card className="shadow-2xl border-0 mb-6">
            <CardHeader className="text-center pb-4">
              <div className="text-6xl mb-4">{result.emoji}</div>
              <CardTitle className="text-2xl md:text-3xl text-gray-800 mb-2">
                🎉 Seu pai é o estilo "{result.title}"!
              </CardTitle>
              <p className="text-lg text-gray-600">{result.description}</p>
            </CardHeader>
            <CardContent className="text-center">
              <div className="bg-gradient-to-r from-yellow-500 to-orange-600 text-white rounded-lg p-6 mb-6">
                <div className="flex items-center justify-center mb-4">
                  <img
                    src="/caneca-personalizada.png"
                    alt="Caneca Personalizada"
                    className="w-20 h-20 object-contain mr-4"
                  />
                  <div className="text-left">
                    <h3 className="text-xl font-bold mb-1">{result.product}</h3>
                    <p className="text-sm opacity-90">{result.canecaPersonalization.style}</p>
                  </div>
                </div>

                <div className="bg-white/20 rounded-lg p-4 mb-4">
                  <h4 className="font-bold mb-2">🎨 Sugestão de Personalização:</h4>
                  <p className="text-sm mb-2">{result.canecaPersonalization.design}</p>
                  <div className="text-xs space-y-1">
                    {result.canecaPersonalization.phrases.map((phrase, index) => (
                      <div key={index} className="bg-white/10 rounded px-2 py-1">
                        "💜 {phrase}"
                      </div>
                    ))}
                  </div>
                </div>

                {/* Personalização Livre */}
                <div className="bg-blue-500/20 rounded-lg p-4 mb-4 border-2 border-blue-300/30">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Edit3 className="w-5 h-5" />
                    <h4 className="font-bold">✨ PERSONALIZE DO SEU JEITO!</h4>
                  </div>
                  <p className="text-sm mb-2">
                    <strong>Você pode personalizar a caneca da forma que preferir!</strong>
                  </p>
                  <p className="text-xs opacity-90">
                    Escolha suas próprias frases, cores, design ou até mesmo uma foto especial. Fale conosco no WhatsApp
                    e criaremos algo único para o seu pai! 🎨
                  </p>
                </div>

                <div className="flex items-center justify-center gap-4">
                  <div className="text-yellow-200 line-through text-lg">De: R$ 89,90</div>
                  <div className="text-3xl font-bold text-white">Por: R$ 69,90</div>
                </div>
                <div className="text-2xl font-bold text-yellow-300 mt-2">{result.discount}</div>
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed">{result.message}</p>

              <div className="text-sm text-gray-600 bg-gray-50 rounded-lg p-3">
                (Dica: É útil, bonito e combina com ele 😎)
              </div>
            </CardContent>
          </Card>

          {/* Dicas de Frases */}
          <Card className="shadow-xl border-0 mb-6 border-2 border-pink-200">
            <CardHeader className="text-center pb-4">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Heart className="w-6 h-6 text-pink-600" />
                <CardTitle className="text-xl text-gray-800">💝 Dicas de Frases Carinhosas</CardTitle>
              </div>
              <p className="text-gray-600 text-sm">
                Inspire-se com essas frases especiais para personalizar sua caneca:
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                {frasesGerais.map((frase, index) => (
                  <div key={index} className="bg-pink-50 border border-pink-200 rounded-lg p-2 text-center">
                    <span className="text-pink-800 font-medium">"{frase}"</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Edit3 className="w-4 h-4 text-yellow-700" />
                  <h4 className="font-bold text-yellow-800">💡 Dica Especial:</h4>
                </div>
                <p className="text-yellow-800 text-sm">
                  <strong>Crie sua própria frase!</strong> Pense em uma lembrança especial, uma piada interna da
                  família, ou algo que só vocês dois entendem. Isso tornará o presente ainda mais único e emocionante! ❤️
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Lead Capture Form */}
          <Card className="shadow-xl border-0">
            <CardHeader className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Gift className="w-6 h-6 text-green-600" />
                <CardTitle className="text-xl text-gray-800">Receba sua oferta + brinde!</CardTitle>
              </div>
              <p className="text-gray-600">Preencha seus dados para garantir o desconto e o brinde exclusivo</p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name" className="flex items-center gap-2 mb-2">
                    <User className="w-4 h-4" />
                    Nome
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Seu nome completo"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="h-12"
                  />
                </div>

                <div>
                  <Label htmlFor="whatsapp" className="flex items-center gap-2 mb-2">
                    <Phone className="w-4 h-4" />
                    WhatsApp
                  </Label>
                  <Input
                    id="whatsapp"
                    type="tel"
                    placeholder="(11) 99999-9999"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    required
                    className="h-12"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={!name || !whatsapp || isSubmitting}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 text-lg"
                  size="lg"
                >
                  {isSubmitting ? "Enviando..." : "🟢 Quero receber minha oferta + brinde"}
                </Button>
              </form>

              <div className="text-center mt-4 text-xs text-gray-500">
                ✅ Seus dados estão seguros • ✅ Sem spam • ✅ Brinde garantido
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
