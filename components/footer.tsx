"use client"

import Link from "next/link"
import { Github, Twitter, Mail, Gamepad2 } from "lucide-react"
import { useLanguage } from "./language-context"

const socialLinks = [
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Mail, href: "mailto:hello@playcrafter.dev", label: "Email" },
]

export function Footer() {
  const { t } = useLanguage()

  const navLinks = [
    { href: "/#about", label: t.header.about },
    { href: "/#projects", label: t.header.games },
    { href: "/#skills", label: t.header.skills },
    { href: "/#contact", label: t.header.contact },
  ]

  const gameLinks = [
    { href: "/games/block-blast", label: "Block Blast" },
  ]

  const legalLinks = [
    { href: "/privacy-policy", label: t.footer.privacy },
  ]

  return (
    <footer className="bg-secondary/30 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Gamepad2 className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-semibold text-foreground">
                PlayCrafter
              </span>
            </Link>
            <p className="text-muted-foreground text-sm">
              {t.hero.description.slice(0, 70)}...
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground">Navigation</h4>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Games */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground">Games</h4>
            <nav className="flex flex-col gap-2">
              {gameLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground">Legal</h4>
            <nav className="flex flex-col gap-2">
              {legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground">Social</h4>
            <div className="flex items-center gap-3">
              {socialLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                  aria-label={link.label}
                >
                  <link.icon className="w-4 h-4" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} PlayCrafter. {t.footer.rights}
          </p>
          <p className="text-muted-foreground text-sm">
            Made with passion in Ukraine
          </p>
        </div>
      </div>
    </footer>
  )
}
