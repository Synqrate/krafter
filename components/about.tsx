"use client"

import { Gamepad2, Trophy, Users, Star } from "lucide-react"
import { useLanguage } from "./language-context"

export function About() {
  const { t } = useLanguage()

  const stats = [
    { icon: Gamepad2, value: "6+", label: t.about.experience },
    { icon: Trophy, value: "25+", label: t.about.gamesCreated },
    { icon: Users, value: "1M+", label: t.about.playersCount },
    { icon: Star, value: "4.8", label: "Rating" },
  ]

  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-primary font-medium">{t.about.title}</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
                {t.about.title}
              </h2>
            </div>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                {t.about.description1}
              </p>
              <p>
                {t.about.description2}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl p-6 border border-border hover:border-primary/50 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                <p className="text-muted-foreground text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
