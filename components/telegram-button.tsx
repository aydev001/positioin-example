"use client"

import { MessageCircle } from "lucide-react"
import { useState } from "react"

export function TelegramButton() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div className="fixed bottom-8 right-8 z-40">
      {/* Tooltip */}
      {isHovered && (
        <div className="absolute bottom-full right-0 mb-3 bg-foreground text-background px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap animate-in fade-in slide-in-from-bottom-2">
          Chat with us on Telegram
        </div>
      )}

      {/* Button */}
      <a
        href="https://t.me/your_channel"
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
      >
        <MessageCircle size={28} className="text-primary-foreground" />
      </a>

      {/* Pulse Animation */}
      <div className="absolute inset-0 bg-primary rounded-full animate-pulse opacity-50"></div>
    </div>
  )
}
