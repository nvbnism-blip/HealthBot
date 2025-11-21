"use client"

import { useLanguage } from "@/lib/language-context"

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="flex gap-2 items-center">
      <button
        onClick={() => setLanguage("vi")}
        className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
          language === "vi" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground/70 hover:text-foreground"
        }`}
      >
        Việt
      </button>
      <button
        onClick={() => setLanguage("en")}
        className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
          language === "en" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground/70 hover:text-foreground"
        }`}
      >
        English
      </button>
    </div>
  )
}
