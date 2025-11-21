"use client"

import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"

export default function HeroSection() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <section className="relative bg-gradient-to-b from-primary/5 to-transparent py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance mb-6">
              Your Personal <span className="text-primary">Health</span> Assistant
            </h1>
            {language === "vi" && (
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance mb-6">
                Trợ lý <span className="text-primary">Sức khỏe</span> Cá nhân
              </h1>
            )}
            <p className="text-lg text-foreground/70 mb-8 text-balance leading-relaxed">{t.heroDescription}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                {t.startYourJourney}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary/10 bg-transparent"
              >
                {t.learnMore}
              </Button>
            </div>
          </div>
          <div className="hidden md:flex items-center justify-center">
            <div className="relative w-full max-w-md h-96 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl flex items-center justify-center">
              <Heart className="w-32 h-32 text-primary/40" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
