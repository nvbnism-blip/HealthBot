"use client"

import { Button } from "@/components/ui/button"
import { Mail, Linkedin, Twitter, Instagram } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"

export default function ContactSection() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <section id="contact" className="py-20 md:py-32 bg-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">{t.getInTouch}</h2>
          <p className="text-lg text-foreground/60 mb-8 text-balance">{t.contactDescription}</p>

          <div className="bg-card rounded-2xl p-8 border border-border mb-8">
            <form className="space-y-4">
              <input
                type="email"
                placeholder={t.yourEmail}
                className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition"
              />
              <textarea
                placeholder={t.yourMessage}
                rows={4}
                className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition resize-none"
              ></textarea>
              <Button className="w-full bg-primary hover:bg-primary/90">{t.sendMessage}</Button>
            </form>
          </div>

          <div className="flex items-center justify-center gap-4 flex-wrap">
            <a
              href="mailto:hello@healthbot.com"
              className="inline-flex items-center gap-2 text-primary hover:underline"
            >
              <Mail className="w-5 h-5" />
              {t.email}
            </a>
            <span className="text-border">•</span>
            <div className="flex gap-4">
              <a href="#" className="text-foreground/60 hover:text-primary transition">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-foreground/60 hover:text-primary transition">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-foreground/60 hover:text-primary transition">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
