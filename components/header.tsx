"use client"

import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import LanguageToggle from "@/components/language-toggle"

export default function Header() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-7 h-7 text-primary" fill="currentColor" />
            <span className="text-2xl font-bold text-foreground">HealthBot</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-foreground/70 hover:text-foreground transition">
              {t.features}
            </a>
            <a href="#testimonials" className="text-foreground/70 hover:text-foreground transition">
              {t.testimonials}
            </a>
            <a href="#contact" className="text-foreground/70 hover:text-foreground transition">
              {t.contact}
            </a>
          </nav>
          <div className="flex items-center gap-4">
            <LanguageToggle />
            <Button className="bg-primary hover:bg-primary/90">{t.getStarted}</Button>
          </div>
        </div>
      </div>
    </header>
  )
}
