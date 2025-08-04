"use client"

import { useState, useEffect } from "react"

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const targetDate = new Date("2025-08-09T23:59:59").getTime()

    const timer = setInterval(() => {
      const now = new Date().getTime()
      const difference = targetDate - now

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        })
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="bg-red-100 border border-red-300 rounded-lg p-3 mb-4">
      <div className="text-center">
        <p className="text-red-800 font-bold text-sm mb-2">⏰ PROMOÇÃO VÁLIDA ATÉ 9 DE AGOSTO!</p>
        <div className="flex justify-center gap-2 text-red-700">
          <div className="bg-red-200 rounded px-2 py-1 text-xs font-bold">
            {timeLeft.days.toString().padStart(2, "0")}d
          </div>
          <div className="bg-red-200 rounded px-2 py-1 text-xs font-bold">
            {timeLeft.hours.toString().padStart(2, "0")}h
          </div>
          <div className="bg-red-200 rounded px-2 py-1 text-xs font-bold">
            {timeLeft.minutes.toString().padStart(2, "0")}m
          </div>
          <div className="bg-red-200 rounded px-2 py-1 text-xs font-bold">
            {timeLeft.seconds.toString().padStart(2, "0")}s
          </div>
        </div>
      </div>
    </div>
  )
}
