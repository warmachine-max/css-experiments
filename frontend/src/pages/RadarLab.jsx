import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card as UICard } from '@/components/ui/card'
import { 
  ShieldAlert, 
  Radio, 
  Crosshair, 
  Sliders, 
  RotateCcw, 
  Cpu, 
  Zap,
  CheckCircle2
} from 'lucide-react'

// Preset Systems / Radar Targets
const PRESET_SYSTEMS = [
  {
    id: 'aesa-radar',
    name: 'AESA Radar Array',
    category: 'Avionics / Radar',
    rangeKm: 280,
    payloadKg: 1200,
    stealthScore: 92,
    tracks: [
      { id: 1, angle: 45, distance: 0.65, label: 'Target Alpha (220 km)' },
      { id: 2, angle: 135, distance: 0.4, label: 'Target Bravo (140 km)' },
      { id: 3, angle: 220, distance: 0.8, label: 'Friendly Node' }
    ]
  },
  {
    id: 'sam-defense',
    name: 'Multi-Layer Air Defense',
    category: 'Surface-to-Air',
    rangeKm: 400,
    payloadKg: 3500,
    stealthScore: 78,
    tracks: [
      { id: 1, angle: 90, distance: 0.85, label: 'Inbound Vector' },
      { id: 2, angle: 300, distance: 0.3, label: 'Low Altitude Contact' }
    ]
  }
]

export default function RadarLab() {
  const [selectedSystem, setSelectedSystem] = useState(PRESET_SYSTEMS[0])
  const [maxRange, setMaxRange] = useState(300)
  const [sweepActive, setSweepActive] = useState(true)

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-6 rounded-2xl backdrop-blur-xl">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30 px-3 py-1">
              Interactive Radar & Specs Lab
            </Badge>
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30 px-3 py-1">
              Polar Coordinate Canvas
            </Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
            <Radio className="w-8 h-8 text-emerald-400 animate-pulse" /> Defense & Radar Lab
          </h1>
          <p className="text-slate-400 mt-1 text-sm">
            Interactive polar SVG radar scope, track signatures, and side-by-side system specification analyzer.
          </p>
        </div>

        <Button 
          onClick={() => setSweepActive(!sweepActive)}
          className={`rounded-xl gap-2 font-semibold cursor-pointer ${
            sweepActive 
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30' 
              : 'bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700'
          }`}
        >
          <Crosshair className="w-4 h-4" />
          {sweepActive ? 'Sweep Active' : 'Pause Radar Sweep'}
        </Button>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Interactive Polar SVG Radar Display */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <UICard className="p-6 bg-slate-950 border-slate-800 rounded-3xl w-full flex flex-col items-center shadow-2xl relative overflow-hidden">
            
            {/* SVG Radar Scope Container */}
            <div className="relative w-full max-w-[420px] aspect-square flex items-center justify-center my-2">
              <svg viewBox="0 0 400 400" className="w-full h-full">
                {/* Background Grid Rings */}
                <circle cx="200" cy="200" r="180" fill="none" stroke="#0f172a" strokeWidth="2" />
                <circle cx="200" cy="200" r="135" fill="none" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="4 4" />
                <circle cx="200" cy="200" r="90" fill="none" stroke="#1e293b" strokeWidth="1.5" />
                <circle cx="200" cy="200" r="45" fill="none" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="4 4" />

                {/* Crosshair Axes */}
                <line x1="200" y1="20" x2="200" y2="380" stroke="#1e293b" strokeWidth="1.5" />
                <line x1="20" y1="200" x2="380" y2="200" stroke="#1e293b" strokeWidth="1.5" />

                {/* Animated Rotating Sweep Line */}
                {sweepActive && (
                  <g className="origin-center animate-[spin_4s_linear_infinite]" style={{ transformOrigin: '200px 200px' }}>
                    <line x1="200" y1="200" x2="200" y2="20" stroke="rgba(16, 185, 129, 0.8)" strokeWidth="2" />
                    <polygon points="200,200 200,20 260,35" fill="url(#sweepGradient)" opacity="0.25" />
                  </g>
                )}

                <defs>
                  <linearGradient id="sweepGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Target Blips */}
                {selectedSystem.tracks.map((track) => {
                  const rad = (track.angle * Math.PI) / 180
                  const r = track.distance * 180
                  const cx = 200 + r * Math.sin(rad)
                  const cy = 200 - r * Math.cos(rad)

                  return (
                    <g key={track.id} className="cursor-pointer group">
                      <circle cx={cx} cy={cy} r="6" fill="#10b981" className="animate-ping opacity-75" />
                      <circle cx={cx} cy={cy} r="5" fill="#10b981" />
                      <text x={cx + 10} y={cy + 4} fill="#6ee7b7" fontSize="10" className="font-mono">
                        {track.label}
                      </text>
                    </g>
                  )
                })}
              </svg>
            </div>

            <p className="text-xs text-slate-500 mt-2 text-center">
              Target blips scale according to operational range ({maxRange} km boundary).
            </p>
          </UICard>
        </div>

        {/* Right Column: Spec Controls & Comparisons */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Select Preset System */}
          <UICard className="p-6 bg-slate-900/90 border-slate-800 rounded-2xl shadow-xl space-y-4">
            <span className="text-sm font-semibold text-white flex items-center gap-2">
              <Cpu className="w-4 h-4 text-emerald-400" /> Select Radar System Profile
            </span>

            <div className="space-y-3">
              {PRESET_SYSTEMS.map((sys) => (
                <button
                  key={sys.id}
                  onClick={() => setSelectedSystem(sys)}
                  className={`
                    w-full p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col gap-2
                    ${selectedSystem.id === sys.id 
                      ? 'bg-slate-800/90 border-emerald-500 ring-2 ring-emerald-500/20 text-white' 
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'}
                  `}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-sm text-slate-200">{sys.name}</span>
                    <Badge variant="outline" className="border-emerald-500/30 text-emerald-300 text-xs">
                      {sys.category}
                    </Badge>
                  </div>
                  <div className="flex gap-4 text-xs text-slate-400 font-mono">
                    <span>Range: {sys.rangeKm} km</span>
                    <span>Stealth Index: {sys.stealthScore}%</span>
                  </div>
                </button>
              ))}
            </div>
          </UICard>

          {/* Dynamic Range Parameter Controls */}
          <UICard className="p-6 bg-slate-900/90 border-slate-800 rounded-2xl shadow-xl space-y-4">
            <span className="text-sm font-semibold text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-cyan-400" /> Operational Parameters
            </span>

            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Maximum Detection Range</span>
                <span className="text-emerald-400 font-mono">{maxRange} km</span>
              </div>
              <input
                type="range"
                min="100"
                max="500"
                value={maxRange}
                onChange={(e) => setMaxRange(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
            </div>
          </UICard>

        </div>

      </div>

    </div>
  )
}