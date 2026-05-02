"use client"

import { useState, useEffect } from "react"
import { Play, Volume2, Maximize2, Settings } from "lucide-react"

function starFromIndex(i: number) {
  const frac = (n: number) => {
    const x = Math.sin(n * 12.9898 + i * 78.233) * 43758.5453
    return x - Math.floor(x)
  }
  return {
    left: `${frac(1) * 100}%`,
    top: `${frac(2) * 60}%`,
    animationDelay: `${frac(3) * 3}s`,
  }
}

const STAR_COUNT = 30

export function GamePreview() {
  const [starsReady, setStarsReady] = useState(false)
  useEffect(() => {
    queueMicrotask(() => setStarsReady(true))
  }, [])

  return (
    <div className="relative group">
      {/* Game window frame */}
      <div className="w-[340px] sm:w-[420px] bg-card rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-border">
        {/* Title bar */}
        <div className="flex items-center justify-between px-4 py-2 bg-secondary border-b border-border">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <span className="text-xs text-muted-foreground ml-2">Shadow Quest - Demo</span>
          </div>
          <div className="flex items-center gap-2">
            <Settings className="w-3.5 h-3.5 text-muted-foreground" />
            <Maximize2 className="w-3.5 h-3.5 text-muted-foreground" />
          </div>
        </div>

        {/* Game screen */}
        <div className="relative aspect-video bg-gradient-to-br from-slate-900 via-purple-900/50 to-slate-900 overflow-hidden">
          {/* Game scene elements */}
          <div className="absolute inset-0">
            {/* Stars (client-only) */}
            {starsReady
              ? Array.from({ length: STAR_COUNT }, (_, i) => (
                  <div
                    key={i}
                    className="absolute w-0.5 h-0.5 bg-white/60 rounded-full animate-pulse"
                    style={starFromIndex(i)}
                  />
                ))
              : null}
            
            {/* Moon */}
            <div className="absolute top-6 right-8 w-12 h-12 rounded-full bg-gradient-to-br from-amber-200 to-amber-400 shadow-lg shadow-amber-400/30" />
            
            {/* Mountains */}
            <svg className="absolute bottom-16 left-0 right-0" viewBox="0 0 420 100" fill="none">
              <path d="M0 100 L60 40 L100 70 L160 20 L220 60 L280 30 L340 50 L400 25 L420 45 L420 100 Z" fill="rgba(30, 20, 50, 0.8)" />
              <path d="M0 100 L80 60 L140 80 L200 50 L260 75 L320 55 L380 70 L420 60 L420 100 Z" fill="rgba(40, 30, 60, 0.9)" />
            </svg>
            
            {/* Ground */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-800 to-transparent" />
            
            {/* Character */}
            <div className="absolute bottom-16 left-1/4 transform -translate-x-1/2">
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute inset-0 w-8 h-12 bg-primary/40 rounded-full blur-xl animate-pulse" />
                {/* Character body */}
                <div className="relative w-8 h-12 bg-gradient-to-b from-primary to-primary/80 rounded-t-full rounded-b-lg shadow-lg">
                  {/* Eyes */}
                  <div className="absolute top-3 left-1.5 w-1.5 h-1.5 bg-white rounded-full" />
                  <div className="absolute top-3 right-1.5 w-1.5 h-1.5 bg-white rounded-full" />
                  {/* Sword */}
                  <div className="absolute -right-3 top-4 w-1 h-6 bg-gradient-to-b from-gray-300 to-gray-500 rounded-full transform rotate-45" />
                </div>
              </div>
            </div>
            
            {/* Enemy */}
            <div className="absolute bottom-16 right-1/4 transform translate-x-1/2">
              <div className="w-10 h-10 bg-gradient-to-b from-red-600 to-red-800 rounded-full shadow-lg animate-bounce" style={{ animationDuration: "2s" }}>
                {/* Eyes */}
                <div className="absolute top-3 left-2 w-2 h-1 bg-yellow-400 rounded-full" />
                <div className="absolute top-3 right-2 w-2 h-1 bg-yellow-400 rounded-full" />
              </div>
            </div>
            
            {/* Floating crystals */}
            <div className="absolute top-20 left-16 w-4 h-6 bg-gradient-to-b from-cyan-400 to-cyan-600 transform rotate-45 animate-bounce shadow-lg shadow-cyan-400/50" style={{ animationDuration: "3s" }} />
            <div className="absolute top-24 right-20 w-3 h-5 bg-gradient-to-b from-purple-400 to-purple-600 transform rotate-45 animate-bounce shadow-lg shadow-purple-400/50" style={{ animationDuration: "2.5s", animationDelay: "0.5s" }} />
          </div>
          
          {/* HUD */}
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <div className="flex items-center gap-1 bg-black/50 backdrop-blur-sm rounded-full px-2 py-1">
              <div className="w-4 h-4 bg-red-500 rounded-sm" />
              <div className="w-16 h-2 bg-gray-700 rounded-full overflow-hidden">
                <div className="w-3/4 h-full bg-gradient-to-r from-red-500 to-red-400" />
              </div>
            </div>
          </div>
          
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/50 backdrop-blur-sm rounded-full px-2 py-1">
            <span className="text-yellow-400 text-xs font-bold">1,250</span>
            <div className="w-3 h-3 bg-yellow-400 rounded-full" />
          </div>
          
          {/* Play button overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center hover:bg-primary transition-colors shadow-lg shadow-primary/50">
              <Play className="w-6 h-6 text-primary-foreground ml-1" fill="currentColor" />
            </button>
          </div>
        </div>

        {/* Controls bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-secondary border-t border-border">
          <div className="flex items-center gap-3">
            <button className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors">
              <Play className="w-4 h-4 text-primary ml-0.5" fill="currentColor" />
            </button>
            <span className="text-xs text-muted-foreground">00:00 / 02:45</span>
          </div>
          <div className="flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-muted-foreground" />
            <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
              <div className="w-2/3 h-full bg-primary rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
