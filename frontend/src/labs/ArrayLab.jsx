import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import {
  Code2,
  Play,
  RotateCcw,
  Sliders,
  Activity,
  ArrowRight,
  Info,
  ChevronRight,
  Zap,
  Layers,
  ArrowLeftRight,
  Repeat
} from 'lucide-react'

const INITIAL_ARRAY = [2, 1, 5, 1, 3, 2, 8, 4]

export default function ArrayLab() {
  const [arrayInput, setArrayInput] = useState('2, 1, 5, 1, 3, 2, 8, 4')
  const [numbers, setNumbers] = useState(INITIAL_ARRAY)
  const [windowSize, setWindowSize] = useState(3)
  const [targetSum, setTargetSum] = useState(7)
  const [activePattern, setActivePattern] = useState('sliding-fixed') // 'sliding-fixed' | 'sliding-variable' | 'two-pointers' | 'fast-slow'

  // Visualizer Execution State
  const [leftPointer, setLeftPointer] = useState(0)
  const [rightPointer, setRightPointer] = useState(0)
  const [slowPointer, setSlowPointer] = useState(0)
  const [fastPointer, setFastPointer] = useState(0)
  const [currentSum, setCurrentSum] = useState(0)
  const [maxSum, setMaxSum] = useState(0)
  const [stepIndex, setStepIndex] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [speed, setSpeed] = useState(600)
  const [logs, setLogs] = useState(['Select a pattern and press Run Visualizer.'])

  const parseArray = () => {
    const parsed = arrayInput
      .split(',')
      .map((n) => parseInt(n.trim(), 10))
      .filter((n) => !isNaN(n))

    if (parsed.length >= 3) {
      setNumbers(parsed)
      resetState()
      setLogs([`Parsed new array of size ${parsed.length}: [${parsed.join(', ')}]`])
    }
  }

  const resetState = () => {
    setLeftPointer(0)
    setRightPointer(0)
    setSlowPointer(0)
    setFastPointer(0)
    setCurrentSum(0)
    setMaxSum(0)
    setStepIndex(0)
    setIsRunning(false)
  }

  // 1. Sliding Window (Fixed Size K)
  const runSlidingWindowFixed = async () => {
    setIsRunning(true)
    resetState()
    const k = Math.min(windowSize, numbers.length)

    let currentWindowSum = 0
    for (let i = 0; i < k; i++) {
      currentWindowSum += numbers[i]
    }

    let maxFound = currentWindowSum
    setLeftPointer(0)
    setRightPointer(k - 1)
    setCurrentSum(currentWindowSum)
    setMaxSum(maxFound)

    setLogs([`Initial window [0 to ${k - 1}] sum = ${currentWindowSum}`])
    await new Promise((r) => setTimeout(r, speed))

    for (let i = k; i < numbers.length; i++) {
      const leftIdx = i - k + 1
      const rightIdx = i

      currentWindowSum = currentWindowSum - numbers[i - k] + numbers[i]
      if (currentWindowSum > maxFound) {
        maxFound = currentWindowSum
      }

      setLeftPointer(leftIdx)
      setRightPointer(rightIdx)
      setCurrentSum(currentWindowSum)
      setMaxSum(maxFound)

      setLogs((prev) => [
        `Slid window to [${leftIdx}..${rightIdx}]. Subtracted ${numbers[i - k]}, Added ${numbers[i]}. New Sum = ${currentWindowSum} (Max = ${maxFound})`,
        ...prev
      ])

      await new Promise((r) => setTimeout(r, speed))
    }

    setLogs((prev) => [
      `COMPLETE: Maximum sum subarray of size ${k} is ${maxFound}`,
      ...prev
    ])
    setIsRunning(false)
  }

  // 2. Two Pointers (Target Sum Pairs)
  const runTwoPointers = async () => {
    setIsRunning(true)
    resetState()

    // Create sorted copy for 2-pointer target sum demo
    const sorted = [...numbers].sort((a, b) => a - b)
    setNumbers(sorted)

    let left = 0
    let right = sorted.length - 1
    let found = false

    setLeftPointer(left)
    setRightPointer(right)
    setLogs([`Sorted array for Two-Pointer Search: [${sorted.join(', ')}]`])
    await new Promise((r) => setTimeout(r, speed))

    while (left < right) {
      const sum = sorted[left] + sorted[right]
      setCurrentSum(sum)
      setLeftPointer(left)
      setRightPointer(right)

      if (sum === targetSum) {
        found = true
        setLogs((prev) => [
          `MATCH FOUND: Pair [${sorted[left]}, ${sorted[right]}] at indices (${left}, ${right}) sums to Target ${targetSum}!`,
          ...prev
        ])
        break
      } else if (sum < targetSum) {
        setLogs((prev) => [
          `Sum ${sum} < Target ${targetSum}. Moving LEFT pointer right (incrementing index ${left} → ${left + 1}).`,
          ...prev
        ])
        left++
      } else {
        setLogs((prev) => [
          `Sum ${sum} > Target ${targetSum}. Moving RIGHT pointer left (decrementing index ${right} → ${right - 1}).`,
          ...prev
        ])
        right--
      }

      await new Promise((r) => setTimeout(r, speed))
    }

    if (!found) {
      setLogs((prev) => [
        `NO PAIR FOUND: No two elements sum up to Target ${targetSum}.`,
        ...prev
      ])
    }

    setIsRunning(false)
  }

  // 3. Fast & Slow Pointers (Floyd's Cycle / Step Traversal)
  const runFastSlowPointers = async () => {
    setIsRunning(true)
    resetState()

    let slow = 0
    let fast = 0
    const n = numbers.length

    setSlowPointer(slow)
    setFastPointer(fast)
    setLogs([`Initialized Slow = 0 (1 step/cycle), Fast = 0 (2 steps/cycle)`])
    await new Promise((r) => setTimeout(r, speed))

    let steps = 0
    while (steps < 6) {
      steps++
      slow = (slow + 1) % n
      fast = (fast + 2) % n

      setSlowPointer(slow)
      setFastPointer(fast)

      setLogs((prev) => [
        `Step ${steps}: Slow moved to index ${slow} (val: ${numbers[slow]}), Fast moved to index ${fast} (val: ${numbers[fast]})`,
        ...prev
      ])

      if (slow === fast) {
        setLogs((prev) => [
          `CYCLE MET: Fast and Slow pointers met at index ${slow}!`,
          ...prev
        ])
        break
      }

      await new Promise((r) => setTimeout(r, speed))
    }

    setIsRunning(false)
  }

  const handleRun = () => {
    if (activePattern === 'sliding-fixed') runSlidingWindowFixed()
    else if (activePattern === 'two-pointers') runTwoPointers()
    else if (activePattern === 'fast-slow') runFastSlowPointers()
  }

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-6 rounded-2xl backdrop-blur-xl">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30 px-3 py-1">
              Array Patterns & Pointers
            </Badge>
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30 px-3 py-1">
              DSA Visual Debugger
            </Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
            <Code2 className="w-8 h-8 text-emerald-400" /> Array & Pointer Lab
          </h1>
          <p className="text-slate-400 mt-1 text-sm">
            Step-by-step visual debugger for Sliding Window, Two Pointers, and Fast/Slow cycle algorithms.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            onClick={resetState}
            variant="outline"
            disabled={isRunning}
            className="border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-700 hover:text-white rounded-xl gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Reset Pointers
          </Button>
          <Button
            onClick={handleRun}
            disabled={isRunning}
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold rounded-xl gap-2 shadow-lg shadow-emerald-500/20 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-slate-950" /> Run Visualizer
          </Button>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Array Visualization Display */}
        <div className="lg:col-span-8 flex flex-col items-center space-y-6">
          <Card className="p-6 bg-slate-900/90 border-slate-800 rounded-3xl w-full flex flex-col items-center shadow-2xl relative">
            
            {/* Top Stat Readouts */}
            <div className="w-full mb-6 grid grid-cols-3 gap-3 bg-slate-950 p-3 rounded-2xl border border-slate-800 text-center">
              <div>
                <div className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">
                  Current Window Sum
                </div>
                <div className="text-lg font-mono font-bold text-cyan-400">{currentSum}</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">
                  Max Sum Found
                </div>
                <div className="text-lg font-mono font-bold text-emerald-400">{maxSum}</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">
                  Array Size (N)
                </div>
                <div className="text-lg font-mono font-bold text-purple-400">{numbers.length}</div>
              </div>
            </div>

            {/* Interactive Array Blocks Visualizer */}
            <div className="w-full py-8 px-4 flex items-center justify-center gap-2 sm:gap-3 overflow-x-auto min-h-[220px]">
              {numbers.map((val, idx) => {
                const isLeft = leftPointer === idx
                const isRight = rightPointer === idx
                const isSlow = slowPointer === idx
                const isFast = fastPointer === idx

                const inSlidingWindow =
                  activePattern === 'sliding-fixed' &&
                  idx >= leftPointer &&
                  idx <= rightPointer

                let borderStyle = 'border-slate-800 bg-slate-950 text-slate-300'
                if (inSlidingWindow) {
                  borderStyle = 'border-cyan-500/80 bg-cyan-950/40 text-cyan-200 ring-2 ring-cyan-500/30'
                }
                if (isLeft && isRight) {
                  borderStyle = 'border-purple-500 bg-purple-950 text-purple-200 ring-4 ring-purple-500/50 scale-105'
                }

                return (
                  <div key={idx} className="flex flex-col items-center gap-2 relative">
                    
                    {/* Top Pointer Badges */}
                    <div className="h-6 flex flex-col items-center justify-end text-[10px] font-mono font-bold">
                      {activePattern === 'fast-slow' ? (
                        <>
                          {isSlow && <span className="text-amber-400 bg-amber-500/20 px-1 rounded">SLOW</span>}
                          {isFast && <span className="text-rose-400 bg-rose-500/20 px-1 rounded">FAST</span>}
                        </>
                      ) : (
                        <>
                          {isLeft && <span className="text-cyan-400 bg-cyan-500/20 px-1 rounded">L ({leftPointer})</span>}
                          {isRight && <span className="text-purple-400 bg-purple-500/20 px-1 rounded">R ({rightPointer})</span>}
                        </>
                      )}
                    </div>

                    {/* Element Box */}
                    <div
                      className={`
                        w-12 h-14 sm:w-14 sm:h-16 rounded-2xl border-2 flex flex-col items-center justify-center text-lg sm:text-xl font-bold font-mono transition-all duration-300 shadow-lg
                        ${borderStyle}
                      `}
                    >
                      {val}
                    </div>

                    {/* Array Index Labels */}
                    <span className="text-[10px] text-slate-500 font-mono">
                      [{idx}]
                    </span>
                  </div>
                )
              })}
            </div>

            {/* Custom Input Bar */}
            <div className="w-full mt-4 pt-4 border-t border-slate-800 flex items-center gap-3">
              <input
                type="text"
                value={arrayInput}
                onChange={(e) => setArrayInput(e.target.value)}
                placeholder="Comma separated numbers e.g. 2, 1, 5, 1, 3"
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-emerald-500"
              />
              <Button
                onClick={parseArray}
                variant="outline"
                disabled={isRunning}
                className="border-slate-800 bg-slate-950 text-slate-300 text-xs rounded-xl"
              >
                Apply Array
              </Button>
            </div>

          </Card>
        </div>

        {/* Right Sidebar Controls & Debugger Console */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Pattern Config Panel */}
          <Card className="p-6 bg-slate-900/90 border-slate-800 rounded-2xl shadow-xl space-y-4">
            <div className="flex items-center gap-2 text-white font-semibold mb-2">
              <Sliders className="w-5 h-5 text-emerald-400" />
              <span>Pattern Setup</span>
            </div>

            {/* Pattern Switcher */}
            <div className="space-y-1.5">
              <label className="text-xs text-slate-400">Select Algorithmic Pattern</label>
              <select
                value={activePattern}
                onChange={(e) => {
                  setActivePattern(e.target.value)
                  resetState()
                }}
                disabled={isRunning}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
              >
                <option value="sliding-fixed">Sliding Window (Fixed K)</option>
                <option value="two-pointers">Two Pointers (Target Sum Pair)</option>
                <option value="fast-slow">Fast & Slow Pointers (Floyd's)</option>
              </select>
            </div>

            {/* Conditional Parameters */}
            {activePattern === 'sliding-fixed' && (
              <div className="space-y-1.5 border-t border-slate-800 pt-3">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Window Size (K)</span>
                  <span className="text-cyan-400 font-mono">{windowSize}</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max={Math.max(2, numbers.length - 1)}
                  value={windowSize}
                  onChange={(e) => setWindowSize(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
              </div>
            )}

            {activePattern === 'two-pointers' && (
              <div className="space-y-1.5 border-t border-slate-800 pt-3">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Target Pair Sum</span>
                  <span className="text-purple-400 font-mono">{targetSum}</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="20"
                  value={targetSum}
                  onChange={(e) => setTargetSum(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400"
                />
              </div>
            )}

            {/* Animation Delay Slider */}
            <div className="space-y-1.5 border-t border-slate-800 pt-3">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Step Delay</span>
                <span className="text-amber-400 font-mono">{speed} ms</span>
              </div>
              <input
                type="range"
                min="200"
                max="1200"
                step="100"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
            </div>
          </Card>

          {/* Execution Log */}
          <Card className="p-6 bg-slate-900/90 border-slate-800 rounded-2xl shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-400" />
                Execution Trace
              </span>
              <Badge variant="outline" className="text-[10px] border-slate-700 text-slate-400">
                Debugger Log
              </Badge>
            </div>

            <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl h-48 overflow-y-auto font-mono text-xs space-y-1 text-slate-300">
              {logs.map((log, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-slate-600 select-none">&gt;</span>
                  <span className={i === 0 ? 'text-emerald-300 font-medium' : 'text-slate-400'}>
                    {log}
                  </span>
                </div>
              ))}
            </div>
          </Card>

        </div>

      </div>

    </div>
  )
}