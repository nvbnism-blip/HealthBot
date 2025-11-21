"use client"

import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const { language } = useLanguage()
  const t = translations[language]

  const footerLinks = {
    product: [
      { label: t.features, href: "#" },
      { label: t.pricing, href: "#" },
      { label: t.faq, href: "#" },
    ],
    company: [
      { label: t.about, href: "#" },
      { label: t.blog, href: "#" },
      { label: t.careers, href: "#" },
    ],
    legal: [
      { label: t.privacy, href: "#" },
      { label: t.terms, href: "#" },
      { label: t.contact, href: "#" },
    ],
  }

  return (
    <footer className="bg-muted/50 border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 className="font-semibold text-foreground mb-4">{t.product}</h4>
            <ul className="space-y-2 text-foreground/60 text-sm">
              {footerLinks.product.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="hover:text-foreground transition">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">{t.company}</h4>
            <ul className="space-y-2 text-foreground/60 text-sm">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="hover:text-foreground transition">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">{t.legal}</h4>
            <ul className="space-y-2 text-foreground/60 text-sm">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="hover:text-foreground transition">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-8">
          <p className="text-center text-foreground/60 text-sm">
            {t.copyright.replace("{year}", currentYear.toString())}
          </p>
        </div>
      </div>
    </footer>
  )
}
