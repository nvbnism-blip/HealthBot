"use client"

import { useState } from "react"
import { MessageCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false)

  const openChatbot = () => {
    // Replace with your actual Botpress chatbot embed URL after publishing
    window.open("https://your-botpress-chatbot-url.com", "_blank", "width=600,height=700")
  }

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {isOpen && (
        <div className="bg-card border border-border rounded-2xl shadow-2xl mb-4 w-96 max-w-[calc(100vw-32px)]">
          <div className="bg-primary text-primary-foreground p-4 rounded-t-2xl flex items-center justify-between">
            <h3 className="font-semibold">HealthBot Assistant</h3>
            <button onClick={() => setIsOpen(false)} className="hover:bg-primary/90 p-1 rounded">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-6 text-center">
            <p className="text-foreground/70 mb-4">Welcome! How can HealthBot help you today?</p>
            <Button onClick={openChatbot} className="w-full bg-primary hover:bg-primary/90">
              Start Chat
            </Button>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-primary hover:bg-primary/90 text-primary-foreground w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        aria-label="Open HealthBot chat"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>
    </div>
  )
}
