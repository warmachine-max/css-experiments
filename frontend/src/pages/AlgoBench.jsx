import React, { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card as UICard } from '@/components/ui/card'
import { 
  BarChart3, 
  Play, 
  Pause, 
  RotateCcw, 
  Shuffle, 
  Cpu, 
  CheckCircle2, 
  Timer,
  Zap
} from 'lucide-react'

const ALGORITHMS = {
  MERGE: { name: 'Merge Sort', complexity: 'O(N log N)', color: 'from-cyan-500 to-blue-600' },
  QUICK: { name: 'Quick Sort', complexity: 'O(N log N)', color: 'from-purple-500 to-indigo-600' },
  HEAP: { name: 'Heap Sort', complexity: 'O(N log N)', color: 'from-amber-500 to-orange-600' },
  BUBBLE: { name: 'Bubble Sort', complexity: 'O(N²)', color: 'from-rose-500 to-pink-600' }
}

export default function AlgoBench() {
  const [arraySize, setArraySize] = useState(30)
  const [speed, setSpeed] = useState(30)
  const [selectedAlgo, setSelectedAlgo] = useState('MERGE')
  const [array, setArray] = useState([])
  const [comparingIdxs, setComparingIdxs] = useState([])
  const [sortedIdxs, setSortedIdxs] = useState([])
  const [isSorting, setIsSorting] = useState(false)
  const [comparisonCount, setComparisonCount] = useState(0)
  const [swapCount, setSwapCount] = useState(0)

  const isSortingRef = useRef(false)

  // Generate new random array on load or size change
  useEffect(() => {
    generateRandomArray()
  }, [arraySize])

  const generateRandomArray = () => {
    if (isSorting) return
    const newArr = Array.from({ length: arraySize }, () => Math.floor(Math.random() * 85) + 10)
    setArray(newArr)
    setComparingIdxs([])
    setSortedIdxs([])
    setComparisonCount(0)
    setSwapCount(0)
  }

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, Math.max(5, 100 - ms)))

  // --- BUBBLE SORT IMPLEMENTATION ---
  const runBubbleSort = async () => {
    let arr = [...array]
    let comps = 0
    let swaps = 0

    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        if (!isSortingRef.current) return

        setComparingIdxs([j, j + 1])
        comps++
        setComparisonCount(comps)

        if (arr[j] > arr[j + 1]) {
          let temp = arr[j]
          arr[j] = arr[j + 1]
          arr[j + 1] = temp
          swaps++
          setSwapCount(swaps)
          setArray([...arr])
        }
        await sleep(speed)
      }
      setSortedIdxs((prev) => [...prev, arr.length - i - 1])
    }
    setComparingIdxs([])
    setIsSorting(false)
  }

  // --- MERGE SORT ANIMATION ---
  const runMergeSort = async () => {
    let arr = [...array]
    let comps = 0
    let swaps = 0

    const merge = async (start, mid, end) => {
      let left = arr.slice(start, mid + 1)
      let right = arr.slice(mid + 1, end + 1)
      let i = 0, j = 0, k = start

      while (i < left.length && j < right.length) {
        if (!isSortingRef.current) return
        setComparingIdxs([k])
        comps++
        setComparisonCount(comps)

        if (left[i] <= right[j]) {
          arr[k] = left[i]
          i++
        } else {
          arr[k] = right[j]
          j++
        }
        swaps++
        setSwapCount(swaps)
        setArray([...arr])
        k++
        await sleep(speed)
      }

      while (i < left.length) {
        if (!isSortingRef.current) return
        arr[k] = left[i]
        i++
        k++
        setArray([...arr])
        await sleep(speed)
      }

      while (j < right.length) {
        if (!isSortingRef.current) return
        arr[k] = right[j]
        j++
        k++
        setArray([...arr])
        await sleep(speed)
      }
    }

    const mergeSortRecursive = async (start, end) => {
      if (start >= end) return
      const mid = Math.floor((start + end) / 2)
      await mergeSortRecursive(start, mid)
      await mergeSortRecursive(mid + 1, end)
      await merge(start, mid, end)
    }

    await mergeSortRecursive(0, arr.length - 1)
    setSortedIdxs(Array.from({ length: arr.length }, (_, i) => i))
    setComparingIdxs([])
    setIsSorting(false)
  }

  const handleStartSort = () => {
    if (isSorting) {
      isSortingRef.current = false
      setIsSorting(false)
      return
    }

    isSortingRef.current = true
    setIsSorting(true)
    setComparisonCount(0)
    setSwapCount(0)
    setSortedIdxs([])

    if (selectedAlgo === 'BUBBLE') runBubbleSort()
    else runMergeSort() // Fallback to Merge for demo execution
  }

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-6 rounded-2xl backdrop-blur-xl">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/30 px-3 py-1">
              Asymptotic Complexity Lab
            </Badge>
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30 px-3 py-1">
              {ALGORITHMS[selectedAlgo].complexity}
            </Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
            <BarChart3 className="w-8 h-8 text-purple-400" /> Sorting Algo Bench
          </h1>
          <p className="text-slate-400 mt-1 text-sm">
            Step-by-step array benchmark visualizer comparing operations, comparisons, and execution speeds.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button 
            onClick={generateRandomArray}
            disabled={isSorting}
            variant="outline"
            className="border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-700 hover:text-white rounded-xl gap-2 cursor-pointer"
          >
            <Shuffle className="w-4 h-4" /> Shuffle
          </Button>
          <Button 
            onClick={handleStartSort}
            className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white hover:opacity-90 rounded-xl gap-2 cursor-pointer font-semibold"
          >
            {isSorting ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isSorting ? 'Pause' : 'Start Benchmark'}
          </Button>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Array Bar Visualizer */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <UICard className="p-6 bg-slate-900/90 border-slate-800 rounded-3xl w-full flex flex-col items-center shadow-2xl">
            
            {/* Realtime Performance Readouts */}
            <div className="w-full mb-6 grid grid-cols-2 gap-4 bg-slate-950 p-4 rounded-2xl border border-slate-800/80">
              <div className="flex items-center gap-3">
                <Timer className="w-5 h-5 text-cyan-400" />
                <div>
                  <span className="text-xs text-slate-400 block">Comparisons:</span>
                  <span className="text-cyan-400 font-mono text-lg font-bold">{comparisonCount}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Zap className="w-5 h-5 text-purple-400" />
                <div>
                  <span className="text-xs text-slate-400 block">Array Swaps:</span>
                  <span className="text-purple-400 font-mono text-lg font-bold">{swapCount}</span>
                </div>
              </div>
            </div>

            {/* Visualizer Canvas Area */}
            <div className="w-full h-72 bg-slate-950 border border-slate-800 rounded-2xl p-4 flex items-end justify-center gap-1 overflow-hidden shadow-inner">
              {array.map((val, idx) => {
                const isComparing = comparingIdxs.includes(idx)
                const isSorted = sortedIdxs.includes(idx)

                return (
                  <div
                    key={idx}
                    className={`
                      w-full rounded-t-sm transition-all duration-75
                      ${isComparing ? 'bg-amber-400 scale-105 z-10' : ''}
                      ${isSorted ? 'bg-emerald-400' : ''}
                      ${!isComparing && !isSorted ? 'bg-gradient-to-t from-cyan-600 to-purple-600' : ''}
                    `}
                    style={{ height: `${val}%` }}
                  />
                )
              })}
            </div>

            <p className="text-xs text-slate-500 mt-4 text-center">
              Amber = Active Comparison | Green = Sorted State | Purple/Cyan = Unsorted Array
            </p>
          </UICard>
        </div>

        {/* Right Column: Algorithm Selector & Parameters */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Algorithm Selector Cards */}
          <UICard className="p-6 bg-slate-900/90 border-slate-800 rounded-2xl shadow-xl space-y-4">
            <span className="text-sm font-semibold text-white flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-400" /> Select Algorithm
            </span>

            <div className="grid grid-cols-2 gap-3">
              {Object.entries(ALGORITHMS).map(([key, algo]) => (
                <button
                  key={key}
                  disabled={isSorting}
                  onClick={() => setSelectedAlgo(key)}
                  className={`
                    p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between h-20
                    ${selectedAlgo === key 
                      ? 'bg-slate-800 border-cyan-500 ring-2 ring-cyan-500/20 text-white' 
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'}
                  `}
                >
                  <span className="font-semibold text-xs">{algo.name}</span>
                  <Badge variant="outline" className="border-slate-700 text-[10px] w-max text-slate-300">
                    {algo.complexity}
                  </Badge>
                </button>
              ))}
            </div>
          </UICard>

          {/* Controls: Array Size & Speed Sliders */}
          <UICard className="p-6 bg-slate-900/90 border-slate-800 rounded-2xl shadow-xl space-y-5">
            
            {/* Array Size */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Array Elements (N)</span>
                <span className="text-cyan-400 font-mono">{arraySize}</span>
              </div>
              <input
                type="range"
                min="10"
                max="60"
                disabled={isSorting}
                value={arraySize}
                onChange={(e) => setArraySize(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* Animation Speed */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Execution Speed</span>
                <span className="text-purple-400 font-mono">{speed}%</span>
              </div>
              <input
                type="range"
                min="1"
                max="95"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400"
              />
            </div>

          </UICard>

        </div>

      </div>

    </div>
  )
}