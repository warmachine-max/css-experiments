import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import {
  Trophy,
  Activity,
  Sliders,
  Users,
  Target,
  Zap,
  RotateCcw,
  TrendingUp,
  ShieldAlert,
  Flame,
  ChevronRight
} from 'lucide-react'

// Mock Data for Player Metrics
const PLAYER_PROFILES = [
  { id: 'p1', name: 'Ruturaj G.', role: 'Opener / Batter', SR: 138, Avg: 41.5, Powerplay: 88, Death: 74 },
  { id: 'p2', name: 'Pathirana M.', role: 'Death Bowler', SR: 14.2, Econ: 7.8, Powerplay: 62, Death: 96 },
  { id: 'p3', name: 'Jadeja R.', role: 'All-Rounder', SR: 132, Econ: 7.1, Powerplay: 80, Death: 85 },
  { id: 'p4', name: 'Shivam D.', role: 'Spin Basher', SR: 158, Avg: 36.2, Powerplay: 60, Death: 91 }
]

export default function CricketLab() {
  // Simulator State
  const [targetScore, setTargetScore] = useState(185)
  const [currentScore, setCurrentScore] = useState(110)
  const [oversBowled, setOversBowled] = useState(13)
  const [wicketsLost, setWicketsLost] = useState(3)

  // Player Radar Selection
  const [selectedPlayer1, setSelectedPlayer1] = useState(PLAYER_PROFILES[0])
  const [selectedPlayer2, setSelectedPlayer2] = useState(PLAYER_PROFILES[1])

  // Calculations
  const ballsRemaining = Math.max(0, 120 - Math.floor(oversBowled) * 6 - Math.round((oversBowled % 1) * 10))
  const runsNeeded = Math.max(0, targetScore - currentScore)
  const currentRR = oversBowled > 0 ? (currentScore / oversBowled).toFixed(2) : '0.00'
  const requiredRR = ballsRemaining > 0 ? ((runsNeeded / ballsRemaining) * 6).toFixed(2) : '0.00'

  // Win Probability Curve Estimation Formula
  const calculateWinProbability = () => {
    if (runsNeeded <= 0) return 100
    if (wicketsLost >= 10 || ballsRemaining <= 0) return 0
    
    const rrr = parseFloat(requiredRR)
    const wicketsLeft = 10 - wicketsLost

    let baseProb = 50 + (wicketsLeft - 5) * 6 - (rrr - 8.5) * 8
    baseProb = Math.max(2, Math.min(98, baseProb))
    return Math.round(baseProb)
  }

  const winProb = calculateWinProbability()

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-6 rounded-2xl backdrop-blur-xl">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30 px-3 py-1">
              Match Telemetry & Analytics
            </Badge>
            <Badge className="bg-amber-500/10 text-amber-400 border-amber-500/30 px-3 py-1">
              Win Probability Engine
            </Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
            <Trophy className="w-8 h-8 text-amber-400" /> Cricket Analytics Lab
          </h1>
          <p className="text-slate-400 mt-1 text-sm">
            Simulate live chase scenarios, required run rate pressure, and player performance metrics.
          </p>
        </div>

        <Button 
          onClick={() => {
            setCurrentScore(110)
            setOversBowled(13)
            setWicketsLost(3)
            setTargetScore(185)
          }}
          variant="outline"
          className="border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-700 hover:text-white rounded-xl gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Reset Scenario
        </Button>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Match Simulator Dashboard */}
        <div className="lg:col-span-8 space-y-6">
          <Card className="p-6 bg-slate-900/90 border-slate-800 rounded-3xl shadow-2xl space-y-6">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <span className="text-lg font-bold text-white flex items-center gap-2">
                <Target className="w-5 h-5 text-emerald-400" /> Chase Scenario Simulator
              </span>
              <Badge variant="outline" className="border-emerald-500/40 text-emerald-300 font-mono">
                Target: {targetScore} Runs
              </Badge>
            </div>

            {/* Probability Gauge Display */}
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
              
              {/* Win Probability Bar */}
              <div className="w-full space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400 flex items-center gap-2">
                    <Flame className="w-4 h-4 text-amber-400" /> Batting Team Win Probability
                  </span>
                  <span className="font-mono font-bold text-2xl text-emerald-400">{winProb}%</span>
                </div>

                <div className="w-full h-4 bg-slate-800 rounded-full overflow-hidden flex">
                  <div 
                    style={{ width: `${winProb}%` }} 
                    className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-500" 
                  />
                  <div 
                    style={{ width: `${100 - winProb}%` }} 
                    className="h-full bg-slate-700 transition-all duration-500" 
                  />
                </div>
              </div>

            </div>

            {/* Live Scenario Telemetry Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider">Score / Wkts</span>
                <p className="text-xl font-mono font-bold text-slate-100">{currentScore} / {wicketsLost}</p>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider">Runs Needed</span>
                <p className="text-xl font-mono font-bold text-amber-400">{runsNeeded} off {ballsRemaining}b</p>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider">Current RR</span>
                <p className="text-xl font-mono font-bold text-cyan-400">{currentRR}</p>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider">Required RR</span>
                <p className={`text-xl font-mono font-bold ${parseFloat(requiredRR) > 12 ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {requiredRR}
                </p>
              </div>
            </div>

            {/* Player Metrics Section */}
            <div className="pt-4 border-t border-slate-800 space-y-4">
              <span className="text-sm font-semibold text-white flex items-center gap-2">
                <Users className="w-4 h-4 text-purple-400" /> Player Profile Comparison
              </span>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {PLAYER_PROFILES.map((p) => (
                  <div key={p.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm text-slate-200">{p.name}</span>
                      <Badge variant="outline" className="text-[10px] border-slate-700 text-slate-400">{p.role}</Badge>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono pt-2 border-t border-slate-900">
                      <div>
                        <span className="text-[9px] text-slate-500 block">Strike Rate</span>
                        <span className="text-cyan-400 font-bold">{p.SR}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-500 block">Powerplay Rating</span>
                        <span className="text-amber-400 font-bold">{p.Powerplay}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-500 block">Death Impact</span>
                        <span className="text-purple-400 font-bold">{p.Death}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </Card>
        </div>

        {/* Right Control Controls */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="p-6 bg-slate-900/90 border-slate-800 rounded-2xl shadow-xl space-y-5">
            <div className="flex items-center gap-2 text-white font-semibold mb-2">
              <Sliders className="w-5 h-5 text-emerald-400" />
              <span>Scenario Controls</span>
            </div>

            {/* Target Score Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Target Score</span>
                <span className="text-amber-400 font-mono">{targetScore}</span>
              </div>
              <input
                type="range"
                min="120"
                max="240"
                value={targetScore}
                onChange={(e) => setTargetScore(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
            </div>

            {/* Current Score Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Current Score</span>
                <span className="text-cyan-400 font-mono">{currentScore}</span>
              </div>
              <input
                type="range"
                min="0"
                max={targetScore}
                value={currentScore}
                onChange={(e) => setCurrentScore(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* Overs Bowled Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Overs Bowled</span>
                <span className="text-emerald-400 font-mono">{oversBowled} Overs</span>
              </div>
              <input
                type="range"
                min="1"
                max="19"
                value={oversBowled}
                onChange={(e) => setOversBowled(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
            </div>

            {/* Wickets Lost Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Wickets Lost</span>
                <span className="text-rose-400 font-mono">{wicketsLost} Wickets</span>
              </div>
              <input
                type="range"
                min="0"
                max="9"
                value={wicketsLost}
                onChange={(e) => setWicketsLost(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-400"
              />
            </div>
          </Card>
        </div>

      </div>

    </div>
  )
}