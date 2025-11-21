"use client"

import { Apple, Dumbbell, Stethoscope, Wind, Brain, Heart } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"

export default function FeaturesSection() {
  const { language } = useLanguage()
  const t = translations[language]

  const features = [
    {
      icon: Heart,
      title: t.healthTracking,
      description: t.healthTrackingDesc,
    },
    {
      icon: Apple,
      title: t.nutritionGuidance,
      description: t.nutritionGuidanceDesc,
    },
    {
      icon: Dumbbell,
      title: t.exercisePlans,
      description: t.exercisePlansDesc,
    },
    {
      icon: Stethoscope,
      title: t.symptomInfo,
      description: t.symptomInfoDesc,
    },
    {
      icon: Wind,
      title: t.stressRelief,
      description: t.stressReliefDesc,
    },
    {
      icon: Brain,
      title: t.wellnessTips,
      description: t.wellnessTipsDesc,
    },
  ]

  return (
    <section id="features" className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            {t.comprehensiveHealthManagement}
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto text-balance">{t.completeSuite}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="bg-card rounded-2xl p-8 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-foreground/60 leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
