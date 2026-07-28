import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import {
  Cpu,
  Layers,
  Zap,
  Sliders,
  RotateCcw,
  Activity,
  Gauge,
  Flame,
  ShieldCheck,
  TrendingUp,
  Boxes
} from 'lucide-react'

// Semiconductor Node Presets
const PROCESS_NODES = [
  { id: '14nm', name: '14nm FinFET', density: 37.5, gateLength: 20, pitch: 70, vdd: 0.80, leakage: 12, architecture: 'FinFET' },
  { id: '7nm', name: '7nm FinFET', density: 91.2, gateLength: 12, pitch: 56, vdd: 0.75, leakage: 8, architecture: 'FinFET' },
  { id: '5nm', name: '5nm FinFET', density: 171.3, gateLength: 10, pitch: 48, vdd: 0.70, leakage: 5, architecture: 'FinFET' },
  { id: '3nm', name: '3nm GAAFET', density: 290.0, gateLength: 6, pitch: 40, vdd: 0.65, leakage: 3.2, architecture: 'GAAFET (RibbonFET)' },
  { id: '2nm', name: '2nm Nanosheet', density: 330.0, gateLength: 5, pitch: 34, vdd: 0.60, leakage: 2.1, architecture: 'GAA Nanosheet' }
]

export default function SiliconLab() {
  const [selectedNode, setSelectedNode] = useState(PROCESS_NODES[3]) // Default 3nm
  const [dieArea, setDieArea] = useState(100) // mm²
  const [clockFreq, setClockFreq] = useState(3.8) // GHz
  const [activityFactor, setActivityFactor] = useState(0.35) // % switching activity

  // Custom Gate Overrides
  const [gateLength, setGateLength] = useState(selectedNode.gateLength)
  const [contactedPolyPitch, setContactedPolyPitch] = useState(selectedNode.pitch)
  const [vdd, setVdd] = useState(selectedNode.vdd)

  // Sync parameters when changing preset process node
  const handleNodeSelect = (node) => {
    setSelectedNode(node)
    setGateLength(node.gateLength)
    setContactedPolyPitch(node.pitch)
    setVdd(node.vdd)
  }

  // Derived Calculations
  const totalTransistorsBillion = ((selectedNode.density * dieArea) / 1000).toFixed(2)

  // Dynamic Power Approximation P_dyn = C * V^2 * f * alpha
  const capacitance = dieArea * 0.08 // pF proxy
  const dynamicPowerWatts = (capacitance * Math.pow(vdd, 2) * clockFreq * activityFactor * 10).toFixed(1)
  
  // Static Leakage Power P_stat = V * I_leakage * Area factor
  const staticPowerWatts = (vdd * selectedNode.leakage * (dieArea / 10) * 0.15).toFixed(1)
  const totalPowerWatts = (parseFloat(dynamicPowerWatts) + parseFloat(staticPowerWatts)).toFixed(1)

  // Performance scaling index
  const perfIndex = ((clockFreq * 100) / (gateLength * 0.5)).toFixed(0)

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-6 rounded-2xl backdrop-blur-xl">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30 px-3 py-1">
              Lithography & Gate Scaling
            </Badge>
            <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/30 px-3 py-1">
              GAAFET / FinFET Physics
            </Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
            <Cpu className="w-8 h-8 text-cyan-400" /> Silicon & Semiconductor Lab
          </h1>
          <p className="text-slate-400 mt-1 text-sm">
            Simulate transistor density (MTr/mm²), gate dimensions, dynamic power scaling (P ∝ V²f), and thermal dissipation.
          </p>
        </div>

        <Button 
          onClick={() => {
            handleNodeSelect(PROCESS_NODES[3])
            setDieArea(100)
            setClockFreq(3.8)
            setActivityFactor(0.35)
          }}
          variant="outline"
          className="border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-700 hover:text-white rounded-xl gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Reset Parameters
        </Button>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Node & Architecture Simulator Main Dashboard */}
        <div className="lg:col-span-8 space-y-6">
          <Card className="p-6 bg-slate-900/90 border-slate-800 rounded-3xl shadow-2xl space-y-6">
            
            {/* Process Node Selector Pills */}
            <div className="space-y-3">
              <span className="text-sm font-semibold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" /> Select Fabrication Node
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {PROCESS_NODES.map((node) => (
                  <button
                    key={node.id}
                    onClick={() => handleNodeSelect(node)}
                    className={`
                      p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between
                      ${selectedNode.id === node.id 
                        ? 'bg-cyan-500/20 border-cyan-500/80 text-white shadow-lg shadow-cyan-500/10' 
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }
                    `}
                  >
                    <span className="font-bold text-sm">{node.name}</span>
                    <span className="text-[10px] text-slate-500 font-mono mt-1">{node.density} MTr/mm²</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Live Metrics Telemetry Panel */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Transistor Count</span>
                <p className="text-2xl font-mono font-bold text-cyan-400 mt-1">{totalTransistorsBillion} B</p>
                <span className="text-[10px] text-slate-400 font-mono">on {dieArea} mm² die</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Total Power (TDP)</span>
                <p className={`text-2xl font-mono font-bold mt-1 ${parseFloat(totalPowerWatts) > 150 ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {totalPowerWatts} W
                </p>
                <span className="text-[10px] text-slate-400 font-mono">Dyn: {dynamicPowerWatts}W | Stat: {staticPowerWatts}W</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Transistor Density</span>
                <p className="text-2xl font-mono font-bold text-purple-400 mt-1">{selectedNode.density}</p>
                <span className="text-[10px] text-slate-400 font-mono">MTr / mm²</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Architecture Type</span>
                <p className="text-sm font-bold text-amber-400 mt-2 truncate">{selectedNode.architecture}</p>
                <span className="text-[10px] text-slate-400 font-mono">Gate Length: {gateLength}nm</span>
              </div>
            </div>

            {/* Power vs Performance Visual Graph Proxy */}
            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5 font-medium text-slate-300">
                  <Activity className="w-4 h-4 text-cyan-400" /> Thermal & Power Envelope Distribution
                </span>
                <span className="font-mono text-cyan-400">Vdd = {vdd}V @ {clockFreq} GHz</span>
              </div>

              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                    <span>Dynamic Power (P_dyn ∝ C · V_dd² · f)</span>
                    <span className="font-mono text-cyan-400">{dynamicPowerWatts} W</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      style={{ width: `${Math.min(100, (parseFloat(dynamicPowerWatts) / 200) * 100)}%` }} 
                      className="h-full bg-cyan-400 transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                    <span>Static Leakage Power (P_stat ∝ I_leak · V_dd)</span>
                    <span className="font-mono text-purple-400">{staticPowerWatts} W</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      style={{ width: `${Math.min(100, (parseFloat(staticPowerWatts) / 200) * 100)}%` }} 
                      className="h-full bg-purple-500 transition-all duration-300"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Physical Gate Metrics Grid */}
            <div className="pt-4 border-t border-slate-800 space-y-3">
              <span className="text-sm font-semibold text-white flex items-center gap-2">
                <Boxes className="w-4 h-4 text-purple-400" /> Gate Geometry Breakdown
              </span>

              <div className="grid grid-cols-3 gap-3 text-center text-xs font-mono">
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-500 block">Gate Length (L_g)</span>
                  <span className="text-cyan-400 font-bold text-base">{gateLength} nm</span>
                </div>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-500 block">Poly Pitch (CPP)</span>
                  <span className="text-amber-400 font-bold text-base">{contactedPolyPitch} nm</span>
                </div>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-500 block">Supply Voltage (V_dd)</span>
                  <span className="text-emerald-400 font-bold text-base">{vdd} V</span>
                </div>
              </div>
            </div>

          </Card>
        </div>

        {/* Right Controls Panel */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="p-6 bg-slate-900/90 border-slate-800 rounded-2xl shadow-xl space-y-5">
            <div className="flex items-center gap-2 text-white font-semibold mb-2">
              <Sliders className="w-5 h-5 text-cyan-400" />
              <span>Die & Frequency Tuning</span>
            </div>

            {/* Die Area Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Silicon Die Area</span>
                <span className="text-cyan-400 font-mono">{dieArea} mm²</span>
              </div>
              <input
                type="range"
                min="25"
                max="400"
                step="5"
                value={dieArea}
                onChange={(e) => setDieArea(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* Clock Frequency Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Clock Frequency</span>
                <span className="text-purple-400 font-mono">{clockFreq} GHz</span>
              </div>
              <input
                type="range"
                min="1.0"
                max="6.0"
                step="0.1"
                value={clockFreq}
                onChange={(e) => setClockFreq(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400"
              />
            </div>

            {/* Vdd Voltage Tuning Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Supply Voltage (V_dd)</span>
                <span className="text-emerald-400 font-mono">{vdd} V</span>
              </div>
              <input
                type="range"
                min="0.50"
                max="1.20"
                step="0.01"
                value={vdd}
                onChange={(e) => setVdd(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
            </div>

            {/* Gate Length Override */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Gate Length (L_g)</span>
                <span className="text-amber-400 font-mono">{gateLength} nm</span>
              </div>
              <input
                type="range"
                min="3"
                max="30"
                step="1"
                value={gateLength}
                onChange={(e) => setGateLength(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
            </div>

            {/* Activity Factor Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Switching Activity (α)</span>
                <span className="text-rose-400 font-mono">{Math.round(activityFactor * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.05"
                max="0.80"
                step="0.05"
                value={activityFactor}
                onChange={(e) => setActivityFactor(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-400"
              />
            </div>

          </Card>
        </div>

      </div>

    </div>
  )
}