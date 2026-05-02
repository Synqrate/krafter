"use client"

import { useState } from "react"
import { Mail, MapPin, Send, Github, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"
import Link from "next/link"

import { useLanguage } from "./language-context"

const socialLinks = [
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Mail, href: "mailto:hello@playcrafter.dev", label: "Email" },
]

export function Contact() {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const contactInfo = [
    { icon: Mail, label: "Email", value: "hello@playcrafter.dev", href: "mailto:hello@playcrafter.dev" },
    { icon: MapPin, label: "Location", value: "Ukraine", href: "#" },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
  }

  return (
    <section id="contact" className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center space-y-2 mb-16">
          <p className="text-primary font-medium">Contact</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            {t.contact.title}
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto mt-4">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact form */}
          <div className="bg-card rounded-2xl border border-border p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-foreground mb-6">
              Send a Message
            </h3>
            <form onSubmit={handleSubmit}>
              <FieldGroup className="gap-5">
                <Field>
                  <FieldLabel htmlFor="name">{t.contact.name}</FieldLabel>
                  <Input
                    id="name"
                    placeholder={t.contact.name}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="email">{t.contact.email}</FieldLabel>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="message">{t.contact.message}</FieldLabel>
                  <Textarea
                    id="message"
                    placeholder="Tell me about your game idea..."
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                  />
                </Field>
                <Button type="submit" size="lg" className="w-full">
                  <Send className="w-4 h-4 mr-2" />
                  {t.contact.send}
                </Button>
              </FieldGroup>
            </form>
          </div>

          {/* Contact info */}
          <div className="space-y-8">
            <div className="space-y-6">
              {contactInfo.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                    <p className="text-foreground group-hover:text-primary transition-colors">
                      {item.value}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Social links */}
            <div className="pt-8 border-t border-border">
              <p className="text-muted-foreground mb-4">Follow development</p>
              <div className="flex items-center gap-4">
                {socialLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                    aria-label={link.label}
                  >
                    <link.icon className="w-5 h-5" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="bg-primary/10 rounded-2xl p-6 border border-primary/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                <span className="text-foreground font-medium">Open for Projects</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Currently accepting new projects and collaboration proposals. Ready to discuss your ideas!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
