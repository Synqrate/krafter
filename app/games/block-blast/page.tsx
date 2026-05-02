"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Star, Download, Users, Smartphone, Monitor, Gamepad2, Target, Grid3X3, Sparkles, Trophy, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const features = [
  {
    icon: Grid3X3,
    title: "Classic gameplay",
    description: "Place blocks on the board and clear lines to score points",
  },
  {
    icon: Zap,
    title: "Combo system",
    description: "Chain clears for score multipliers and bonus rewards",
  },
  {
    icon: Trophy,
    title: "Achievements",
    description: "Unlock achievements and compete with friends on the leaderboard",
  },
  {
    icon: Target,
    title: "Daily challenges",
    description: "New tasks every day with unique rewards",
  },
  {
    icon: Sparkles,
    title: "Visual themes",
    description: "Customize the look with different themes and block styles",
  },
  {
    icon: Users,
    title: "Multiplayer",
    description: "Compete with players around the world in real time",
  },
]

const stats = [
  { icon: Download, value: "500K+", label: "Downloads" },
  { icon: Star, value: "4.8", label: "Rating" },
  { icon: Users, value: "50K+", label: "Active players" },
]

const platforms = [
  { icon: Smartphone, label: "iOS", available: true },
  { icon: Smartphone, label: "Android", available: true },
  { icon: Monitor, label: "Web", available: true },
]

export default function BlockBlastPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Gamepad2 className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-semibold text-foreground">PlayCrafter</span>
            </Link>
            <Button variant="ghost" asChild>
              <Link href="/#projects" className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                All games
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-orange-500/10 via-transparent to-transparent" />
          <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
                    Puzzle Game
                  </Badge>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground text-balance">
                    Block Blast
                  </h1>
                  <p className="text-xl text-muted-foreground leading-relaxed">
                    An addictive puzzle that keeps your brain sharp. Place blocks, clear lines, and beat your high score.
                  </p>
                </div>

                {/* Stats */}
                <div className="flex flex-wrap gap-6">
                  {stats.map((stat) => (
                    <div key={stat.label} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
                        <stat.icon className="w-5 h-5 text-orange-400" />
                      </div>
                      <div>
                        <p className="font-bold text-foreground">{stat.value}</p>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Platforms */}
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">Available on:</p>
                  <div className="flex flex-wrap gap-3">
                    {platforms.map((platform) => (
                      <Badge
                        key={platform.label}
                        variant="secondary"
                        className="flex items-center gap-2 px-4 py-2"
                      >
                        <platform.icon className="w-4 h-4" />
                        {platform.label}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-4">
                  <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white">
                    <Download className="w-5 h-5 mr-2" />
                    Download
                  </Button>
                  <Button size="lg" variant="outline">
                    Play online
                  </Button>
                </div>
              </div>

              {/* Game Preview */}
              <div className="relative">
                <div className="relative max-w-sm mx-auto">
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/30 to-amber-500/30 rounded-3xl blur-3xl" />
                  {/* Screenshot */}
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-border/50">
                    <Image
                      src="/images/block-blast.png"
                      alt="Block Blast - Classic Block Puzzle Game screenshot showing colorful blocks on an 8x8 grid"
                      width={800}
                      height={1200}
                      className="w-full h-auto"
                      sizes="(max-width: 768px) 100vw, 400px"
                      priority
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-secondary/30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Game features
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Block Blast blends classic block puzzle gameplay with modern mechanics
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature) => (
                <Card key={feature.title} className="bg-card/50 border-border hover:border-orange-500/50 transition-colors">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center mb-4">
                      <feature.icon className="w-6 h-6 text-orange-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How to Play */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                How to play
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Simple rules, but you will need strategy to win
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-orange-500/20 flex items-center justify-center mx-auto">
                  <span className="text-2xl font-bold text-orange-400">1</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground">Drag blocks</h3>
                <p className="text-muted-foreground">
                  Drag blocks of different shapes onto the 8×8 board
                </p>
              </div>
              <div className="text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-orange-500/20 flex items-center justify-center mx-auto">
                  <span className="text-2xl font-bold text-orange-400">2</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground">Fill lines</h3>
                <p className="text-muted-foreground">
                  When a row or column is full, it clears automatically
                </p>
              </div>
              <div className="text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-orange-500/20 flex items-center justify-center mx-auto">
                  <span className="text-2xl font-bold text-orange-400">3</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground">Score points</h3>
                <p className="text-muted-foreground">
                  The more lines you clear at once, the higher your score
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-b from-orange-500/10 to-transparent">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Ready to play?
            </h2>
            <p className="text-muted-foreground mb-8">
              Download Block Blast for free and start playing right now.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white">
                <Download className="w-5 h-5 mr-2" />
                App Store
              </Button>
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white">
                <Download className="w-5 h-5 mr-2" />
                Google Play
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-secondary/30 border-t border-border py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Gamepad2 className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-semibold text-foreground">PlayCrafter</span>
            </Link>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <Link href="/privacy-policy" className="hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link href="/#contact" className="hover:text-foreground transition-colors">
                Contact
              </Link>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} PlayCrafter
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
