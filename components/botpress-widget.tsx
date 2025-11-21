"use client"

import { useEffect } from "react"

export function BotpressWidget() {
  useEffect(() => {
    // Load Botpress inject script
    const injectScript = document.createElement("script")
    injectScript.src = "https://cdn.botpress.cloud/webchat/v3.4/inject.js"
    injectScript.async = true
    injectScript.onload = () => {
      // Load Botpress config after inject script loads
      const configScript = document.createElement("script")
      configScript.src = "https://files.bpcontent.cloud/2025/11/21/02/20251121025110-BNBQX655.js"
      configScript.async = true
      configScript.onerror = () => {
        console.log("[v0] Botpress config failed to load")
      }
      document.body.appendChild(configScript)
    }
    injectScript.onerror = () => {
      console.log("[v0] Botpress inject script failed to load")
    }
    document.body.appendChild(injectScript)

    return () => {
      // Cleanup if component unmounts
      const scripts = document.querySelectorAll('script[src*="botpress"]')
      scripts.forEach((script) => script.remove())
    }
  }, [])

  return null
}
