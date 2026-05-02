"use client"

import { useState } from "react"
import { ExternalLink, Github, ChevronLeft, ChevronRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import Image from "next/image"

import { useLanguage } from "./language-context"

const projectsData = [
  {
    id: 0,
    key: "blockBlast",
    tags: ["Unity", "C#", "Puzzle", "Mobile"],
    color: "from-orange-500/20 to-amber-500/20",
    platforms: { pc: false, mobile: true },
    link: "/games/block-blast",
    featured: true,
    genre: "Puzzle",
    image: "/images/block-blast.png",
  },
  {
    id: 1,
    key: "neonRacer",
    tags: ["Unity", "C#", "Multiplayer", "Mobile"],
    color: "from-cyan-500/20 to-blue-500/20",
    platforms: { pc: true, mobile: true },
    link: "#",
    featured: true,
    genre: "Racing",
  },
  {
    id: 2,
    key: "shadowRealm",
    tags: ["Unreal Engine", "C++", "2D", "Roguelike"],
    color: "from-purple-500/20 to-pink-500/20",
    platforms: { pc: true, mobile: false },
    github: "https://github.com",
    link: "#",
    featured: true,
    genre: "Metroidvania",
  },
  {
    id: 3,
    key: "puzzleQuest",
    tags: ["Unity", "C#", "Mobile", "F2P"],
    color: "from-yellow-500/20 to-orange-500/20",
    platforms: { pc: false, mobile: true },
    github: "https://github.com",
    link: "#",
    featured: true,
    genre: "Puzzle",
  },
  {
    id: 4,
    key: "spaceColony",
    tags: ["Godot", "GDScript", "Strategy", "PC"],
    color: "from-emerald-500/20 to-teal-500/20",
    platforms: { pc: true, mobile: false },
    github: "https://github.com",
    link: "#",
    featured: false,
    genre: "Strategy",
  },
  {
    id: 5,
    key: "pixelDungeon",
    tags: ["Unity", "C#", "Pixel Art", "Roguelike"],
    color: "from-red-500/20 to-orange-500/20",
    platforms: { pc: true, mobile: true },
    github: "https://github.com",
    link: "#",
    featured: false,
    genre: "Roguelike",
  },
  {
    id: 6,
    key: "rhythmMaster",
    tags: ["Unity", "C#", "Audio", "Mobile"],
    color: "from-pink-500/20 to-violet-500/20",
    platforms: { pc: true, mobile: true },
    github: "https://github.com",
    link: "#",
    featured: false,
    genre: "Rhythm",
  },
]

export function Projects() {
  const { t } = useLanguage()
  const [currentPage, setCurrentPage] = useState(0)
  const projectsPerPage = 3
  const totalPages = Math.ceil(projectsData.length / projectsPerPage)

  const displayedProjects = projectsData.slice(
    currentPage * projectsPerPage,
    (currentPage + 1) * projectsPerPage
  )

  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div className="space-y-2">
            <p className="text-primary font-medium">{t.projects.title}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              {t.projects.title}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
              disabled={currentPage === 0}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="text-sm text-muted-foreground px-2">
              {currentPage + 1} / {totalPages}
            </span>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={currentPage === totalPages - 1}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedProjects.map((project) => {
            const projectT = t.projects.items[project.key] || { title: project.key, description: "" }
            return (
              <div
                key={project.id}
                className="group bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Game preview */}
                <div className={`h-48 bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`${projectT.title} screenshot`}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="absolute inset-4 bg-background/90 rounded-xl shadow-xl flex items-center justify-center overflow-hidden">
                      <div className="text-center">
                        <div className="w-16 h-16 mx-auto mb-2 bg-primary/20 rounded-xl flex items-center justify-center">
                          <Play className="w-8 h-8 text-primary" />
                        </div>
                        <span className="text-xs text-muted-foreground font-mono">{project.genre}</span>
                      </div>
                    </div>
                  )}
                  
                  {project.featured && (
                    <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground z-10">
                      Featured
                    </Badge>
                  )}
                  
                  {/* Decorative elements */}
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
                </div>

                {/* Project info */}
                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <h3 className="text-xl font-semibold text-foreground">
                      {projectT.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      {project.platforms.pc && (
                        <span className="text-xs bg-secondary px-2 py-1 rounded-md text-muted-foreground">
                          PC
                        </span>
                      )}
                      {project.platforms.mobile && (
                        <span className="text-xs bg-secondary px-2 py-1 rounded-md text-muted-foreground">
                          Mobile
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {projectT.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    {project.github && (
                      <Button asChild variant="outline" size="sm">
                        <Link href={project.github} target="_blank">
                          <Github className="w-4 h-4 mr-2" />
                          Code
                        </Link>
                      </Button>
                    )}
                    <Button asChild size="sm">
                      <Link href={project.link || "#"}>
                        <ExternalLink className="w-4 h-4 mr-2" />
                        {project.link && project.link !== "#" ? t.projects.viewGame : "Play"}
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
