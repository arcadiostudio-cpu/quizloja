"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Gift, Clock, Users, AlertTriangle } from "lucide-react"
import Link from "next/link"
import { CountdownTimer } from "@/components/countdown-timer"

const questions = [
  {
    id: 1,
    question: "O que o seu pai mais gosta de fazer no tempo livre?",
    options: [
      { id: "a", text: "Assistir o jogo do seu time do coração", type: "conectado", points: 3 },
      { id: "b", text: "Organizar coisas ou consertar algo", type: "pratico", points: 3 },
      { id: "c", text: "Sair com estilo", type: "estiloso", points: 3 },
      { id: "d", text: "Caminhar ou se exercitar", type: "ativo", points: 3 },
      { id: "e", text: "Conversar com a família no WhatsApp", type: "conectado", points: 2 },
    ],
  },
  {
    id: 2,
    question: "O que ele nunca esquece de levar ao sair de casa?",
    options: [
      { id: "a", text: "Celular", type: "conectado", points: 2 },
      { id: "b", text: "Fone de ouvido", type: "conectado", points: 3 },
      { id: "c", text: "Relógio", type: "estiloso", points: 3 },
      { id: "d", text: "Ferramentas", type: "pratico", points: 3 },
      { id: "e", text: "Boné ou acessórios", type: "estiloso", points: 2 },
    ],
  },
  {
    id: 3,
    question: "Como ele lida com tecnologia?",
    options: [
      { id: "a", text: "Ama e quer sempre o mais novo", type: "conectado", points: 3 },
      { id: "b", text: "Só usa o básico", type: "pratico", points: 2 },
      { id: "c", text: "Não entende, mas tenta", type: "pratico", points: 3 },
      { id: "d", text: "Já tá quase virando influencer", type: "conectado", points: 3 },
      { id: "e", text: "Usa melhor que eu 😅", type: "conectado", points: 2 },
    ],
  },
  {
    id: 4,
    question: "Qual é o estilo do seu pai para se vestir?",
    options: [
      { id: "a", text: "Confortável e prático", type: "pratico", points: 3 },
      { id: "b", text: "Sempre arrumado e elegante", type: "estiloso", points: 3 },
      { id: "c", text: "Roupas esportivas", type: "ativo", points: 3 },
      { id: "d", text: "Casual moderno", type: "conectado", points: 2 },
      { id: "e", text: "Clássico e tradicional", type: "estiloso", points: 2 },
    ],
  },
  {
    id: 5,
    question: "Qual é o 'superpoder' mais marcante do seu paizão?",
    options: [
      { id: "a", text: "Consegue arrumar qualquer coisa quebrada", type: "pratico", points: 3 },
      { id: "b", text: "Sempre sabe onde estão as coisas perdidas", type: "pratico", points: 2 },
      { id: "c", text: "Faz as melhores piadas (mesmo as ruins 😂)", type: "estiloso", points: 2 },
      { id: "d", text: "Nunca cansa de brincar e correr", type: "ativo", points: 3 },
      { id: "e", text: "Resolve tudo pelo celular em 2 minutos", type: "conectado", points: 3 },
      { id: "f", text: "Sempre tem a resposta certa na hora certa", type: "estiloso", points: 3 },
      { id: "g", text: "Consegue carregar 20 sacolas de uma vez só", type: "ativo", points: 2 },
      { id: "h", text: "Lembra de todos os aniversários da família", type: "conectado", points: 2 },
    ],
  },
]

const allProducts = [
  {
    id: 1,
    title: "🔥 OFERTA ÚNICA E EXCLUSIVA!",
    product: "RELÓGIO BE-X10",
    model: "Série 10 2025 - GPS",
    price: "R$ 219,00",
    originalPrice: "R$ 299,00",
    discount: "27% OFF",
    description: "Smartwatch completo com GPS e 2 pulseiras esportivas",
    color: "from-blue-500 to-purple-600",
    image: "/relogio-be-x10.png",
    scarcity: "APENAS 2 UNIDADES RESTANTES!",
    urgency: "Esta oferta não se repete",
    stock: 2,
    features: ["GPS Integrado", "Resistente à Umidade", "2 Pulseiras Incluídas", "Bateria 7 Dias"],
  },
  {
    id: 2,
    title: "⚡ ÚLTIMA OPORTUNIDADE!",
    product: "CELULAR REALME NOTE 60",
    model: "128GB + 4GB RAM",
    price: "R$ 850,00",
    originalPrice: "R$ 1.199,00",
    discount: "29% OFF",
    description: "Smartphone com câmera dupla e tela de alta resolução",
    color: "from-green-500 to-teal-600",
    image: "/celular-realme-note60.png",
    scarcity: "ÚLTIMA UNIDADE DISPONÍVEL!",
    urgency: "Oferta única - não perca!",
    stock: 1,
    features: ["Câmera Dupla 50MP", 'Tela 6.7" Full HD+', "Bateria 5000mAh", "Carregamento Rápido"],
  },
  {
    id: 3,
    title: "🚀 SUPER LANÇAMENTO!",
    product: "REALME C75X",
    model: "256GB + 8GB RAM",
    price: "R$ 1.615,00",
    originalPrice: "R$ 2.199,00",
    discount: "27% OFF",
    description: "Smartphone premium com câmera tripla e performance superior",
    color: "from-purple-500 to-pink-600",
    image: "/realme-c75x.jpg",
    scarcity: "APENAS 2 UNIDADES EM ESTOQUE!",
    urgency: "Lançamento com desconto especial",
    stock: 2,
    features: ["Câmera Tripla 108MP", "256GB Armazenamento", "8GB RAM", "Processador Octa-Core"],
  },
  {
    id: 4,
    title: "🎵 OFERTA INTELIGENTE!",
    product: "AMAZON ALEXA",
    model: "Echo Pop - Assistente Virtual",
    price: "R$ 450,00",
    originalPrice: "R$ 599,00",
    discount: "25% OFF",
    description: "Alto-falante inteligente com Alexa integrada",
    color: "from-cyan-500 to-blue-600",
    image: "/amazon-alexa.jpg",
    scarcity: "ÚLTIMA UNIDADE RESTANTE!",
    urgency: "Casa inteligente ao alcance",
    stock: 1,
    features: ["Alexa Integrada", "Controle por Voz", "Som de Qualidade", "Casa Conectada"],
  },
  {
    id: 5,
    title: "🎧 ÁUDIO PREMIUM!",
    product: "FONE KAIDI KD-7019",
    model: "Bluetooth 5.0 - Tela Digital",
    price: "R$ 199,00",
    originalPrice: "R$ 299,00",
    discount: "33% OFF",
    description: "Fone sem fio com case inteligente e tela digital",
    color: "from-orange-500 to-red-600",
    image: "/fone-kaidi.webp",
    scarcity: "APENAS 3 PARES RESTANTES!",
    urgency: "Qualidade premium por menos",
    stock: 3,
    features: ["Bluetooth 5.0", "Case com Tela Digital", "Cancelamento de Ruído", "Bateria 24h"],
  },
  {
    id: 6,
    title: "☕ PRESENTE ESPECIAL!",
    product: "CANECA PERSONALIZADA",
    model: "Dia dos Pais - Design Exclusivo",
    price: "R$ 69,90",
    originalPrice: "R$ 89,90",
    discount: "22% OFF",
    description: "Caneca personalizada com frases carinhosas para o Dia dos Pais",
    color: "from-yellow-500 to-orange-600",
    image: "/caneca-personalizada.png",
    scarcity: "APENAS 8 UNIDADES DISPONÍVEIS!",
    urgency: "Presente único e especial",
    stock: 8,
    features: ["Design Exclusivo", "Frases Carinhosas", "Material Resistente", "Presente Único"],
  },
]

// Função para gerar ofertas verdadeiramente aleatórias
const getRandomOffers = () => {
  // Cria uma cópia embaralhada do array
  const shuffled = [...allProducts].sort(() => Math.random() - 0.5)

  // Adiciona mais aleatoriedade baseada em timestamp
  const timestamp = Date.now()
  const randomSeed = timestamp % allProducts.length

  // Rotaciona o array baseado no seed aleatório
  const rotated = [...shuffled.slice(randomSeed), ...shuffled.slice(0, randomSeed)]

  // Retorna 2 ofertas aleatórias
  return [rotated[0], rotated[1]]
}

type ViewState = "question" | "offer"

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<{ id: string; type: string; points: number }[]>([])
  const [selectedOption, setSelectedOption] = useState<string>("")
  const [viewState, setViewState] = useState<ViewState>("question")
  const [currentOffer, setCurrentOffer] = useState(0)
  const [sessionOffers] = useState(() => getRandomOffers())
  const router = useRouter()

  const progress = ((currentQuestion + (viewState === "offer" ? 0.5 : 0)) / questions.length) * 100

  const handleAnswer = () => {
    if (!selectedOption) return

    const selectedAnswerOption = questions[currentQuestion].options.find((opt) => opt.id === selectedOption)
    if (!selectedAnswerOption) return

    const newAnswers = [
      ...answers,
      {
        id: selectedAnswerOption.id,
        type: selectedAnswerOption.type,
        points: selectedAnswerOption.points,
      },
    ]
    setAnswers(newAnswers)

    // Mostrar ofertas após perguntas específicas
    if (currentQuestion === 0) {
      // Após responder a 1ª pergunta
      setCurrentOffer(0)
      setViewState("offer")
    } else if (currentQuestion === 2) {
      // Após responder a 3ª pergunta
      setCurrentOffer(1)
      setViewState("offer")
    } else {
      proceedToNext()
    }

    function proceedToNext() {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setSelectedOption("")
      } else {
        // Calculate result with weighted scoring
        const typeScores = newAnswers.reduce(
          (acc, answer) => {
            acc[answer.type] = (acc[answer.type] || 0) + answer.points
            return acc
          },
          {} as Record<string, number>,
        )

        const resultType = Object.entries(typeScores).reduce((a, b) => (typeScores[a[0]] > typeScores[b[0]] ? a : b))[0]

        // Store result and redirect
        localStorage.setItem("quizResult", resultType)
        router.push("/resultado")
      }
    }
  }

  const handleAdvanceFromOffer = () => {
    setViewState("question")
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedOption("")
    } else {
      // Calculate result
      const typeScores = answers.reduce(
        (acc, answer) => {
          acc[answer.type] = (acc[answer.type] || 0) + answer.points
          return acc
        },
        {} as Record<string, number>,
      )

      const resultType = Object.entries(typeScores).reduce((a, b) => (typeScores[a[0]] > typeScores[b[0]] ? a : b))[0]

      localStorage.setItem("quizResult", resultType)
      router.push("/resultado")
    }
  }

  if (viewState === "offer") {
    const offer = sessionOffers[currentOffer]
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            {/* Progress Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1">
                <Progress value={progress} className="h-2" />
                <p className="text-sm text-gray-600 mt-2">
                  Pergunta {currentQuestion + 1} de {questions.length} - Oferta Exclusiva!
                </p>
              </div>
            </div>

            {/* Countdown Timer */}
            <CountdownTimer />

            {/* Offer Card */}
            <Card className="shadow-2xl border-0 overflow-hidden border-4 border-red-400">
              <div className={`bg-gradient-to-r ${offer.color} p-6 text-white text-center relative`}>
                <div className="absolute top-2 right-2 bg-white text-red-600 px-2 py-1 rounded-full text-xs font-bold">
                  ÚNICA!
                </div>
                <div className="text-4xl font-bold mb-2">{offer.discount}</div>
                <h2 className="text-xl md:text-2xl font-bold mb-2">{offer.title}</h2>
              </div>

              <CardContent className="p-6 text-center">
                {/* Product Image */}
                <div className="flex justify-center mb-4">
                  <img
                    src={offer.image || "/placeholder.svg"}
                    alt={offer.product}
                    className="w-32 h-32 md:w-40 md:h-40 object-contain"
                  />
                </div>

                <h3 className="text-xl font-bold text-gray-800 mb-1">{offer.product}</h3>
                <p className="text-sm text-gray-600 mb-4">{offer.model}</p>
                <p className="text-gray-600 mb-4">{offer.description}</p>

                {/* Features */}
                <div className="grid grid-cols-2 gap-2 mb-4 text-xs">
                  {offer.features.map((feature, index) => (
                    <div key={index} className="bg-gray-50 rounded p-2">
                      <span className="text-gray-700">✓ {feature}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <div className="flex items-center justify-center gap-4">
                    <div className="text-gray-500 line-through text-lg">De: {offer.originalPrice}</div>
                    <div className="text-3xl font-bold text-green-600">Por: {offer.price}</div>
                  </div>
                </div>

                {/* Escassez Extrema */}
                <div className="bg-red-100 border-2 border-red-400 rounded-lg p-4 mb-4">
                  <div className="flex items-center justify-center gap-2 text-red-700 mb-2">
                    <AlertTriangle className="w-5 h-5" />
                    <span className="font-bold text-lg">ESTOQUE CRÍTICO!</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-red-800">
                    <Users className="w-4 h-4" />
                    <span className="font-bold text-sm">{offer.scarcity}</span>
                  </div>
                </div>

                <div className="bg-yellow-100 border-2 border-yellow-400 rounded-lg p-4 mb-6">
                  <div className="flex items-center justify-center gap-2 text-yellow-800">
                    <Clock className="w-5 h-5" />
                    <span className="font-bold">{offer.urgency}</span>
                  </div>
                </div>

                {/* Stock Visual */}
                <div className="mb-6">
                  <p className="text-sm text-gray-600 mb-2">Unidades restantes:</p>
                  <div className="flex justify-center gap-1">
                    {Array.from({ length: 10 }, (_, i) => (
                      <div key={i} className={`w-4 h-4 rounded ${i < offer.stock ? "bg-red-500" : "bg-gray-200"}`} />
                    ))}
                  </div>
                </div>

                <Button
                  onClick={handleAdvanceFromOffer}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 text-lg animate-pulse"
                  size="lg"
                >
                  <Gift className="w-5 h-5 mr-2" />
                  GARANTIR OFERTA ÚNICA AGORA!
                </Button>

                <p className="text-xs text-gray-500 mt-3">⚠️ Esta oferta não aparecerá novamente!</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  const currentQ = questions[currentQuestion]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar
              </Button>
            </Link>
            <div className="flex-1">
              <Progress value={progress} className="h-2" />
              <p className="text-sm text-gray-600 mt-2">
                Pergunta {currentQuestion + 1} de {questions.length}
              </p>
            </div>
          </div>

          {/* Question Card */}
          <Card className="shadow-xl border-0">
            <CardHeader className="text-center pb-4">
              <div className="text-4xl mb-2">🤔</div>
              <CardTitle className="text-xl md:text-2xl text-gray-800">{currentQ.question}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {currentQ.options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => setSelectedOption(option.id)}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 ${
                    selectedOption === option.id
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-4 h-4 rounded-full border-2 ${
                        selectedOption === option.id ? "border-blue-500 bg-blue-500" : "border-gray-300"
                      }`}
                    >
                      {selectedOption === option.id && (
                        <div className="w-full h-full rounded-full bg-white scale-50"></div>
                      )}
                    </div>
                    <span className="font-medium">{option.text}</span>
                  </div>
                </button>
              ))}

              <Button
                onClick={handleAnswer}
                disabled={!selectedOption}
                className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3"
                size="lg"
              >
                {currentQuestion < questions.length - 1 ? "Próxima Pergunta" : "Ver Resultado"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
