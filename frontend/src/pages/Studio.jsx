import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card as UICard } from '@/components/ui/card'
import { 
  Palette, 
  Copy, 
  Check, 
  Sparkles, 
  Layers, 
  Sliders, 
  RotateCcw,
  Eye
} from 'lucide-react'

const PRESET_GRADIENTS = [
  { name: 'Cyber Neon', color1: '#06b6d4', color2: '#9333ea', color3: '#ec4899' },
  { name: 'Midnight Aurora', color1: '#3b82f6', color2: '#10b981', color3: '#6366f1' },
  { name: 'Sunset Glow', color1: '#f97316', color2: '#e11d48', color3: '#8b5cf6' },
  { name: 'Emerald Forest', color1: '#059669', color2: '#0284c7', color3: '#10b981' }
]

export default function Studio() {
  const [color1, setColor1] = useState('#06b6d4')
  const [color2, setColor2] = useState('#9333ea')
  const [color3, setColor3] = useState('#ec4899')
  const [blur, setBlur] = useState(24)
  const [opacity, setOpacity] = useState(60)
  const [borderOpacity, setBorderOpacity] = useState(30)
  const [copied, setCopied] = useState(false)

  const glassStyle = {
    background: `rgba(15, 23, 42, ${opacity / 100})`,
    backdropFilter: `blur(${blur}px)`,
    WebkitBackdropFilter: `blur(${blur}px)`,
    borderColor: `rgba(255, 255, 255, ${borderOpacity / 100})`
  }

  const generatedCss = `/* Glassmorphic Card Style */
background: rgba(15, 23, 42, ${opacity / 100});
backdrop-filter: blur(${blur}px);
-webkit-backdrop-filter: blur(${blur}px);
border: 1px solid rgba(255, 255, 255, ${borderOpacity / 100});`

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedCss)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const applyPreset = (preset) => {
    setColor1(preset.color1)
    setColor2(preset.color2)
    setColor3(preset.color3)
  }

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-6 rounded-2xl backdrop-blur-xl">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge className="bg-pink-500/10 text-pink-400 border-pink-500/30 px-3 py-1">
              UI Design Lab
            </Badge>
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30 px-3 py-1">
              CSS Glassmorphism
            </Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
            <Palette className="w-8 h-8 text-pink-400" /> Glass & Mesh Studio
          </h1>
          <p className="text-slate-400 mt-1 text-sm">
            Craft multi-color ambient mesh gradients, adjust refraction blurs, and export ready-to-use CSS.
          </p>
        </div>

        <Button 
          onClick={handleCopy}
          className="bg-gradient-to-r from-pink-500 to-purple-600 text-white hover:opacity-90 rounded-xl gap-2 cursor-pointer font-semibold"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied CSS!' : 'Copy CSS Snippet'}
        </Button>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Live Glass Canvas Preview */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <UICard className="p-8 bg-slate-950 border-slate-800 rounded-3xl w-full flex flex-col items-center shadow-2xl relative overflow-hidden min-h-[420px] justify-center">
            
            {/* Ambient Background Gradient Glow Spheres */}
            <div 
              className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full blur-3xl opacity-70 pointer-events-none transition-all duration-500"
              style={{ backgroundColor: color1 }}
            />
            <div 
              className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full blur-3xl opacity-70 pointer-events-none transition-all duration-500"
              style={{ backgroundColor: color2 }}
            />
            <div 
              className="absolute top-1/2 right-1/3 w-48 h-48 rounded-full blur-3xl opacity-60 pointer-events-none transition-all duration-500"
              style={{ backgroundColor: color3 }}
            />

            {/* Glassmorphic Card Preview */}
            <div 
              style={glassStyle}
              className="z-10 p-8 rounded-3xl border max-w-sm w-full shadow-2xl space-y-4 text-center transition-all duration-300"
            >
              <div className="w-12 h-12 mx-auto rounded-2xl bg-white/10 flex items-center justify-center border border-white/20 shadow-inner">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">
                Glassmorphism Card
              </h3>
              <p className="text-xs text-slate-300/80 leading-relaxed">
                Adjust the blur radius, panel opacity, and border opacity controls to customize your glass effect.
              </p>
              <div className="pt-2 flex items-center justify-center gap-2">
                <Badge variant="outline" className="border-white/20 text-white bg-white/5 text-[11px]">
                  Blur: {blur}px
                </Badge>
                <Badge variant="outline" className="border-white/20 text-white bg-white/5 text-[11px]">
                  Opacity: {opacity}%
                </Badge>
              </div>
            </div>

          </UICard>
        </div>

        {/* Right Column: Customization Controls & Presets */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Presets */}
          <UICard className="p-6 bg-slate-900/90 border-slate-800 rounded-2xl shadow-xl space-y-4">
            <span className="text-sm font-semibold text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" /> Color Presets
            </span>

            <div className="grid grid-cols-2 gap-3">
              {PRESET_GRADIENTS.map((p) => (
                <button
                  key={p.name}
                  onClick={() => applyPreset(p)}
                  className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-pink-500/50 transition-all text-left cursor-pointer group flex flex-col gap-2"
                >
                  <span className="text-xs font-semibold text-slate-300 group-hover:text-pink-400 transition-colors">
                    {p.name}
                  </span>
                  <div className="flex gap-1.5">
                    <span className="w-4 h-4 rounded-full" style={{ backgroundColor: p.color1 }} />
                    <span className="w-4 h-4 rounded-full" style={{ backgroundColor: p.color2 }} />
                    <span className="w-4 h-4 rounded-full" style={{ backgroundColor: p.color3 }} />
                  </div>
                </button>
              ))}
            </div>
          </UICard>

          {/* Color & Glass Sliders */}
          <UICard className="p-6 bg-slate-900/90 border-slate-800 rounded-2xl shadow-xl space-y-5">
            <span className="text-sm font-semibold text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-pink-400" /> Glass & Mesh Controls
            </span>

            {/* Colors Pickers */}
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Color 1</label>
                <input 
                  type="color" 
                  value={color1} 
                  onChange={(e) => setColor1(e.target.value)} 
                  className="w-full h-8 rounded-lg bg-slate-950 border border-slate-800 cursor-pointer p-0.5"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Color 2</label>
                <input 
                  type="color" 
                  value={color2} 
                  onChange={(e) => setColor2(e.target.value)} 
                  className="w-full h-8 rounded-lg bg-slate-950 border border-slate-800 cursor-pointer p-0.5"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Color 3</label>
                <input 
                  type="color" 
                  value={color3} 
                  onChange={(e) => setColor3(e.target.value)} 
                  className="w-full h-8 rounded-lg bg-slate-950 border border-slate-800 cursor-pointer p-0.5"
                />
              </div>
            </div>

            {/* Blur Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Backdrop Blur</span>
                <span className="text-cyan-400 font-mono">{blur}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="40"
                value={blur}
                onChange={(e) => setBlur(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* Opacity Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Panel Opacity</span>
                <span className="text-pink-400 font-mono">{opacity}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="95"
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-pink-400"
              />
            </div>

            {/* Border Opacity Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Border Opacity</span>
                <span className="text-purple-400 font-mono">{borderOpacity}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="80"
                value={borderOpacity}
                onChange={(e) => setBorderOpacity(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400"
              />
            </div>

          </UICard>

        </div>

      </div>

    </div>
  )
}