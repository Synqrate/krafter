"use client"

import { useState, useEffect } from "react"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { GamePreview } from "./game-preview"

import { useLanguage } from "./language-context"

/** Only runs on client after mount — avoids SSR/client style & Math differences. */
function particleFromIndex(i: number) {
  const frac = (n: number) => {
    const x = Math.sin(n * 12.9898 + i * 78.233) * 43758.5453
    return x - Math.floor(x)
  }
  return {
    left: `${frac(1) * 100}%`,
    top: `${frac(2) * 100}%`,
    animationDelay: `${frac(3) * 2}s`,
    animationDuration: `${2 + frac(4) * 3}s`,
  }
}

const PARTICLE_COUNT = 20

export function Hero() {
  const { t } = useLanguage()
  const [fxReady, setFxReady] = useState(false)
  useEffect(() => {
    queueMicrotask(() => setFxReady(true))
  }, [])

  return (
    <section className="min-h-screen flex items-center pt-16 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
      
      {/* Animated particles (client-only — no SSR markup to hydrate) */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden>
        {fxReady
          ? Array.from({ length: PARTICLE_COUNT }, (_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-primary/30 rounded-full animate-pulse"
                style={particleFromIndex(i)}
              />
            ))
          : null}
      </div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-primary font-medium">{t.hero.greeting}</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                PlayCrafter
              </h1>
              <h2 className="text-xl sm:text-2xl text-muted-foreground">
                {t.hero.role}
              </h2>
            </div>
            
            <p className="text-muted-foreground text-lg leading-relaxed max-w-lg">
              {t.hero.description}
            </p>

            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="#projects">
                  {t.hero.gamesBtn}
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#contact">
                  {t.hero.contactBtn}
                </Link>
              </Button>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <Link 
                href="https://github.com" 
                target="_blank"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Github className="w-6 h-6" />
              </Link>
              <Link 
                href="https://linkedin.com" 
                target="_blank"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Linkedin className="w-6 h-6" />
              </Link>
              <Link 
                href="mailto:hello@playcrafter.dev"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="w-6 h-6" />
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <GamePreview />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/30 rounded-full blur-3xl" />
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent/20 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-6 h-6 text-muted-foreground" />
      </div>
    </section>
  )
}
