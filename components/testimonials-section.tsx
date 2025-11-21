"use client"

import { Star } from "lucide-react"
import { Card } from "@/components/ui/card"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"

export default function TestimonialsSection() {
  const { language } = useLanguage()
  const t = translations[language]

  const testimonials = [
    {
      name: t.sarahJohnson,
      role: t.fitnessEnthusiast,
      image: "/diverse-woman-avatar.png",
      content: t.sarahTestimonial,
    },
    {
      name: t.michaelChen,
      role: t.busyProfessional,
      image: "/man-avatar.png",
      content: t.michaelTestimonial,
    },
    {
      name: t.emmaWilliams,
      role: t.wellnessCoach,
      image: "/woman-coach-avatar.jpg",
      content: t.emmaTestimonial,
    },
  ]

  return (
    <section id="testimonials" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">{t.trustedByThousands}</h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto text-balance">{t.userExperience}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-8 hover:shadow-lg transition-shadow">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-accent fill-accent" />
                ))}
              </div>
              <p className="text-foreground/80 mb-6 leading-relaxed italic">"{testimonial.content}"</p>
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full bg-muted"
                />
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-foreground/60">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
