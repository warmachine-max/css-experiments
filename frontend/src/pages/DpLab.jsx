import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Play, RotateCcw, Cpu, Layers, CheckCircle2, ArrowRight } from 'lucide-react'

export default function DpLab() {
  const [targetN, setTargetN] = useState(6)
  const [dpStrategy, setDpStrategy] = useState('tabulation') // 'tabulation' | 'memoization'
  const [table, setTable] = useState([])
  const [activeIdx, setActiveIdx] = useState(null)
  const [subIndices, setSubIndices] = useState([])
  const [isRunning, setIsRunning] = useState(false)
  const [step, setStep] = useState(0)

  // Reset runner whenever targetN or strategy changes
  useEffect(() => {
    resetRunner()
  }, [targetN, dpStrategy])

  const resetRunner = () => {
    setIsRunning(false)
    setStep(0)
    setActiveIdx(null)
    setSubIndices([])

    if (dpStrategy === 'tabulation') {
      const arr = Array(targetN + 1).fill(null)
      arr[0] = 0
      if (targetN > 0) arr[1] = 1
      setTable(arr)
    } else {
      // Top-Down Memoization initialization
      setTable(Array(targetN + 1).fill(null))
    }
  }

  const runStep = () => {
    if (step >= targetN - 1) {
      setIsRunning(false)
      setActiveIdx(null)
      setSubIndices([])
      return
    }

    if (dpStrategy === 'tabulation') {
      const nextIdx = step + 2
      setTable((prev) => {
        const updated = [...prev]
        updated[nextIdx] = updated[nextIdx - 1] + updated[nextIdx - 2]
        return updated
      })
      setActiveIdx(nextIdx)
      setSubIndices([nextIdx - 1, nextIdx - 2])
    } else {
      // Top-Down simulation order fill
      const currentIdx = step === 0 ? 0 : step === 1 ? 1 : step + 0
      if (step === 0) {
        setTable((prev) => {
          const updated = [...prev]
          updated[0] = 0
          return updated
        })
        setActiveIdx(0)
        setSubIndices([])
      } else if (step === 1) {
        setTable((prev) => {
          const updated = [...prev]
          updated[1] = 1
          return updated
        })
        setActiveIdx(1)
        setSubIndices([])
      } else {
        const nextIdx = step
        setTable((prev) => {
          const updated = [...prev]
          updated[nextIdx] = updated[nextIdx - 1] + updated[nextIdx - 2]
          return updated
        })
        setActiveIdx(nextIdx)
        setSubIndices([nextIdx - 1, nextIdx - 2])
      }
    }

    setStep((s) => s + 1)
  }

  const handleAutoRun = () => {
    if (isRunning) return
    setIsRunning(true)
    resetRunner()

    let currentStep = 0
    const totalSteps = targetN - 1

    const interval = setInterval(() => {
      if (currentStep >= totalSteps) {
        clearInterval(interval)
        setIsRunning(false)
        setActiveIdx(null)
        setSubIndices([])
        return
      }

      const nextIdx = currentStep + 2
      setTable((prev) => {
        const updated = [...prev]
        if (currentStep === 0 && dpStrategy === 'tabulation') {
          updated[0] = 0
          if (targetN > 0) updated[1] = 1
        }
        updated[nextIdx] = updated[nextIdx - 1] + updated[nextIdx - 2]
        return updated
      })

      setActiveIdx(nextIdx)
      setSubIndices([nextIdx - 1, nextIdx - 2])
      currentStep++
      setStep(currentStep)
    }, 650)
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Title Header */}
      <div className="space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
          Dynamic Programming Lab
        </h1>
        <p className="text-slate-400">
          Visualize overlapping subproblems, memoization caches, and bottom-up tabulation tables in real time.
        </p>
      </div>

      {/* Control Panel Card */}
      <Card className="bg-slate-900/40 border-slate-800 backdrop-blur-xl">
        <CardContent className="p-6 space-y-6">
          
          {/* Top Row: N Picker & Strategy Selector */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            
            {/* Strategy Switch */}
            <div className="flex items-center bg-slate-950/80 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setDpStrategy('tabulation')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  dpStrategy === 'tabulation'
                    ? 'bg-gradient-to-r from-emerald-500 to-cyan-600 text-slate-950 font-bold shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Tabulation (Bottom-Up)
              </button>
              <button
                onClick={() => setDpStrategy('memoization')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  dpStrategy === 'memoization'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Memoization (Top-Down)
              </button>
            </div>

            {/* Target N Selectors */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-slate-400">Target N:</span>
              {[4, 5, 6, 7, 8, 9].map((n) => (
                <Button
                  key={n}
                  size="sm"
                  variant={targetN === n ? 'default' : 'outline'}
                  onClick={() => setTargetN(n)}
                  className={
                    targetN === n
                      ? 'bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400'
                      : 'border-slate-800 text-slate-400 hover:text-slate-200'
                  }
                >
                  N = {n}
                </Button>
              ))}
            </div>
          </div>

          {/* Bottom Row: Actions */}
          <div className="flex items-center justify-between border-t border-slate-800/80 pt-4">
            <div className="text-xs text-slate-500 font-mono">
              Formula: <span className="text-slate-300">dp[i] = dp[i-1] + dp[i-2]</span>
            </div>

            <div className="flex items-center gap-3">
              <Button
                onClick={handleAutoRun}
                disabled={isRunning}
                className="bg-gradient-to-r from-emerald-500 to-cyan-600 hover:opacity-90 text-slate-950 font-semibold gap-2 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                Auto Run
              </Button>
              <Button
                onClick={runStep}
                disabled={isRunning || step >= targetN - 1}
                variant="outline"
                className="border-slate-700 text-slate-300 hover:bg-slate-800 gap-2 cursor-pointer"
              >
                <Cpu className="w-4 h-4 text-cyan-400" />
                Step Forward
              </Button>
              <Button
                onClick={resetRunner}
                variant="ghost"
                size="icon"
                className="text-slate-400 hover:text-white"
              >
                <RotateCcw className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* DP State Table Visualizer */}
      <Card className="bg-slate-900/40 border-slate-800 backdrop-blur-xl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-slate-100 text-lg flex items-center gap-2">
              <Layers className="w-5 h-5 text-emerald-400" />
              {dpStrategy === 'tabulation' ? 'Tabulation Table Array' : 'Memoization Cache Array'}
            </CardTitle>
            <Badge
              variant="outline"
              className={
                dpStrategy === 'tabulation'
                  ? 'border-emerald-500/40 text-emerald-300 bg-emerald-950/20'
                  : 'border-purple-500/40 text-purple-300 bg-purple-950/20'
              }
            >
              Time: O(N) | Space: O(N)
            </Badge>
          </div>
          <CardDescription className="text-slate-400 text-sm">
            {dpStrategy === 'tabulation'
              ? 'Iterative bottom-up fill from base cases (dp[0], dp[1]) up to dp[N].'
              : 'Recursive top-down lookup, caching calculated values to prevent duplicate branch calls.'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          
          {/* Array Cells Grid */}
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-3">
            {table.map((val, idx) => {
              const isActive = activeIdx === idx
              const isSub = subIndices.includes(idx)
              const isFilled = val !== null

              let borderBgStyles = 'bg-slate-950/50 border-slate-800 text-slate-600'
              if (isActive) {
                borderBgStyles = 'bg-emerald-500/20 border-emerald-400 scale-105 shadow-lg shadow-emerald-500/20 text-emerald-200'
              } else if (isSub) {
                borderBgStyles = 'bg-cyan-500/15 border-cyan-500/60 text-cyan-200'
              } else if (isFilled) {
                borderBgStyles = 'bg-slate-900/90 border-slate-700 text-slate-200'
              }

              return (
                <div
                  key={idx}
                  className={`flex flex-col items-center p-3 rounded-xl border transition-all duration-300 relative ${borderBgStyles}`}
                >
                  <span className="text-[10px] font-mono text-slate-500 mb-1">
                    dp[{idx}]
                  </span>
                  <span className="text-2xl font-bold font-mono">
                    {isFilled ? val : '?'}
                  </span>
                  {isActive && (
                    <span className="absolute -top-2 px-1.5 py-0.5 text-[9px] font-bold bg-emerald-400 text-slate-950 rounded-full">
                      ACTIVE
                    </span>
                  )}
                  {isSub && (
                    <span className="absolute -top-2 px-1.5 py-0.5 text-[9px] font-bold bg-cyan-500 text-slate-950 rounded-full">
                      PARAM
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Active Step Context Box */}
          {activeIdx !== null && subIndices.length === 2 && (
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between text-sm animate-in fade-in">
              <div className="flex items-center gap-2 text-slate-300">
                <span className="font-mono text-cyan-400">dp[{subIndices[0]}] ({table[subIndices[0]]})</span>
                <span>+</span>
                <span className="font-mono text-cyan-400">dp[{subIndices[1]}] ({table[subIndices[1]]})</span>
                <ArrowRight className="w-4 h-4 text-slate-500" />
                <span className="font-bold text-emerald-400 font-mono">
                  dp[{activeIdx}] = {table[activeIdx]}
                </span>
              </div>
              <span className="text-xs text-slate-500">Step {step} of {targetN - 1}</span>
            </div>
          )}

          {/* Success Banner */}
          {step >= targetN - 1 && table[targetN] !== null && (
            <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 flex items-center gap-3 text-emerald-300 text-sm animate-in fade-in">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>
                Computation complete! <strong>Fibonacci({targetN}) = {table[targetN]}</strong>
              </span>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}