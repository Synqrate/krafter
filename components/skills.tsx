"use client"

import { useLanguage } from "./language-context"

export function Skills() {
  const { t } = useLanguage()

  const skillCategories = [
    {
      title: t.skills.categories.engines,
      skills: [
        { name: "Unity / C#", level: 95 },
        { name: "Unreal Engine / C++", level: 88 },
        { name: "Godot / GDScript", level: 80 },
        { name: "Phaser.js", level: 75 },
      ],
    },
    {
      title: t.skills.categories.design,
      skills: [
        { name: "Level Design", level: 92 },
        { name: "Game Mechanics", level: 90 },
        { name: "Balancing / Economy", level: 85 },
        { name: "Narrative Design", level: 78 },
      ],
    },
    {
      title: t.skills.categories.art,
      skills: [
        { name: "Pixel Art / 2D Art", level: 82 },
        { name: "3D Modeling (Blender)", level: 75 },
        { name: "Animation", level: 80 },
        { name: "Sound Design / FMOD", level: 70 },
      ],
    },
  ]

  const technologies = [
    { name: "Unity", icon: "🎮" },
    { name: "Unreal", icon: "🔷" },
    { name: "C#", icon: "💜" },
    { name: "C++", icon: "⚡" },
    { name: "Blender", icon: "🧊" },
    { name: "Photoshop", icon: "🎨" },
    { name: "Git", icon: "📦" },
    { name: "Steam", icon: "🎯" },
  ]

  return (
    <section id="skills" className="py-24 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center space-y-2 mb-16">
          <p className="text-primary font-medium">Technologies</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            {t.skills.title}
          </h2>
        </div>

        {/* Technology icons */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="flex items-center gap-2 bg-card border border-border rounded-full px-4 py-2 hover:border-primary/50 transition-colors"
            >
              <span className="text-lg">{tech.icon}</span>
              <span className="text-sm text-foreground">{tech.name}</span>
            </div>
          ))}
        </div>

        {/* Skill bars */}
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div key={category.title} className="space-y-6">
              <h3 className="text-lg font-semibold text-foreground">
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{skill.name}</span>
                      <span className="text-primary font-medium">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
