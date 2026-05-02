"use client"

import Link from "next/link"
import { ArrowLeft, Gamepad2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/language-context"

export default function PrivacyPolicyPage() {
  const { t } = useLanguage()
  const pt = t.privacy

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
              <Link href="/" className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                {pt.backToHome}
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-16">
        <article className="max-w-3xl mx-auto px-4 sm:px-6">
          <header className="mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              {pt.title}
            </h1>
            <p className="text-muted-foreground">
              {pt.lastUpdated}: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </p>
          </header>

          <div className="prose prose-invert max-w-none space-y-8">
            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">{pt.sections.intro.title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {pt.sections.intro.content}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">{pt.sections.dataCollect.title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {pt.sections.dataCollect.content}
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                {pt.sections.dataCollect.list.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">{pt.sections.dataUse.title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {pt.sections.dataUse.content}
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                {pt.sections.dataUse.list.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">{pt.sections.thirdParty.title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {pt.sections.thirdParty.content}
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                {pt.sections.thirdParty.list.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">{pt.sections.ads.title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {pt.sections.ads.content}
              </p>
            </section>

            <section className="space-y-4 bg-primary/5 p-6 rounded-2xl border border-primary/20">
              <h2 className="text-xl font-semibold text-primary">{pt.sections.children.title}</h2>
              <p className="text-muted-foreground leading-relaxed italic">
                {pt.sections.children.content}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">{pt.sections.storage.title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {pt.sections.storage.content}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">{pt.sections.security.title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {pt.sections.security.content}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">{pt.sections.rights.title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {pt.sections.rights.content}
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                {pt.sections.rights.list.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">{pt.sections.changes.title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {pt.sections.changes.content}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">{pt.sections.contact.title}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {pt.sections.contact.content}
              </p>
              <div className="bg-secondary/50 rounded-lg p-6 space-y-2">
                <p className="text-foreground font-medium">PlayCrafter</p>
                <p className="text-muted-foreground">Email: privacy@playcrafter.dev</p>
                <p className="text-muted-foreground">{pt.sections.contact.address}</p>
              </div>
            </section>
          </div>
        </article>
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
              <Link href="/games/block-blast" className="hover:text-foreground transition-colors">
                Block Blast
              </Link>
              <Link href="/#contact" className="hover:text-foreground transition-colors">
                {t.header.contact}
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
