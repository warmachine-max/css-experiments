import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card as UICard } from '@/components/ui/card'
import { 
  Grid, 
  Play, 
  RotateCcw, 
  Sparkles, 
  Square, 
  Ban, 
  Layers, 
  Code2, 
  Zap, 
  ArrowRight 
} from 'lucide-react'

export default function GridLab() {
  const [rows, setRows] = useState(5)
  const [cols, setCols] = useState(5)
  const [obstacles, setObstacles] = useState(new Set(['1-2', '2-1']))
  const [dpGrid, setDpGrid] = useState([])
  const [activeStep, setActiveStep] = useState(null)
  const [isCalculating, setIsCalculating] = useState(false)
  const [pathCount, setPathCount] = useState(0)

  // Recalculate DP Grid matrix whenever dimensions or obstacles change
  useEffect(() => {
    computeGridDP()
  }, [rows, cols, obstacles])

  const toggleObstacle = (r, c) => {
    // Start (0,0) and End (rows-1, cols-1) cannot be blocked
    if ((r === 0 && c === 0) || (r === rows - 1 && c === cols - 1)) return

    const key = `${r}-${c}`
    const newObstacles = new Set(obstacles)
    if (newObstacles.has(key)) {
      newObstacles.delete(key)
    } else {
      newObstacles.add(key)
    }
    setObstacles(newObstacles)
  }

  const computeGridDP = () => {
    const grid = Array.from({ length: rows }, () => Array(cols).fill(0))

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (obstacles.has(`${r}-${c}`)) {
          grid[r][c] = 0
          continue
        }

        if (r === 0 && c === 0) {
          grid[0][0] = 1
        } else {
          const top = r > 0 ? grid[r - 1][c] : 0
          const left = c > 0 ? grid[r][c - 1] : 0
          grid[r][c] = top + left
        }
      }
    }

    setDpGrid(grid)
    setPathCount(grid[rows - 1][cols - 1])
  }

  const resetGrid = () => {
    setObstacles(new Set(['1-2', '2-1']))
    setActiveStep(null)
  }

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-6 rounded-2xl backdrop-blur-xl">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30 px-3 py-1">
              2D Matrix State Space
            </Badge>
            <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/30 px-3 py-1">
              Time Complexity: O(M×N)
            </Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
            <Grid className="w-8 h-8 text-cyan-400" /> Grid DP & Path Studio
          </h1>
          <p className="text-slate-400 mt-1 text-sm">
            Visualize cell-by-cell path counts, place dynamic obstacles, and inspect DP table transitions.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button 
            onClick={resetGrid}
            variant="outline"
            className="border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-700 hover:text-white rounded-xl gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Reset Grid
          </Button>
        </div>
      </div>

      {/* Main Studio Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Interactive 2D Grid Visualizer */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <UICard className="p-6 bg-slate-900/90 border-slate-800 rounded-3xl w-full flex flex-col items-center shadow-2xl">
            
            {/* Control Bar: Grid Dimension Controls */}
            <div className="w-full mb-6 flex items-center justify-between bg-slate-950 p-4 rounded-2xl border border-slate-800/80">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-400">Rows:</span>
                  <input
                    type="number"
                    min="3"
                    max="8"
                    value={rows}
                    onChange={(e) => setRows(Math.min(8, Math.max(3, Number(e.target.value))))}
                    className="w-12 bg-slate-900 border border-slate-700 text-cyan-400 font-mono text-center rounded-lg py-1 text-sm font-semibold"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-400">Cols:</span>
                  <input
                    type="number"
                    min="3"
                    max="8"
                    value={cols}
                    onChange={(e) => setCols(Math.min(8, Math.max(3, Number(e.target.value))))}
                    className="w-12 bg-slate-900 border border-slate-700 text-cyan-400 font-mono text-center rounded-lg py-1 text-sm font-semibold"
                  />
                </div>
              </div>

              <div className="text-xs text-right">
                <span className="text-slate-400 block">Total Paths to End:</span>
                <span className="text-emerald-400 font-mono text-lg font-bold">{pathCount}</span>
              </div>
            </div>

            {/* Dynamic Grid Matrix Display */}
            <div 
              className="grid gap-3 w-full max-w-[460px] aspect-square p-4 bg-slate-950 rounded-2xl border border-slate-800 shadow-inner"
              style={{
                gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`
              }}
            >
              {dpGrid.map((row, r) =>
                row.map((val, c) => {
                  const isBlocked = obstacles.has(`${r}-${c}`)
                  const isStart = r === 0 && c === 0
                  const isEnd = r === rows - 1 && c === cols - 1

                  return (
                    <button
                      key={`${r}-${c}`}
                      onClick={() => toggleObstacle(r, c)}
                      className={`
                        relative flex flex-col items-center justify-center rounded-xl border transition-all cursor-pointer select-none font-mono
                        ${isStart ? 'bg-emerald-950/80 border-emerald-500/80 text-emerald-300 ring-2 ring-emerald-500/30' : ''}
                        ${isEnd ? 'bg-cyan-950/80 border-cyan-500/80 text-cyan-300 ring-2 ring-cyan-500/30' : ''}
                        ${isBlocked ? 'bg-red-950/60 border-red-800/80 text-red-400 shadow-inner' : ''}
                        ${!isStart && !isEnd && !isBlocked ? 'bg-slate-900/90 border-slate-800 hover:border-cyan-500/40 text-slate-200' : ''}
                      `}
                    >
                      {/* Cell Role Badge */}
                      {isStart && <span className="text-[10px] uppercase tracking-wider text-emerald-400 font-sans font-semibold">Start</span>}
                      {isEnd && <span className="text-[10px] uppercase tracking-wider text-cyan-400 font-sans font-semibold">End</span>}
                      {isBlocked && <Ban className="w-5 h-5 text-red-400" />}

                      {/* DP Path Count Value */}
                      {!isBlocked && (
                        <span className={`text-lg font-bold ${isStart || isEnd ? '' : 'text-slate-100'}`}>
                          {val}
                        </span>
                      )}

                      {/* Cell Coordinate Tag */}
                      <span className="absolute bottom-1 right-1.5 text-[9px] text-slate-500 font-mono">
                        ({r},{c})
                      </span>
                    </button>
                  )
                })
              )}
            </div>

            <p className="text-xs text-slate-500 mt-4 text-center">
              Click any middle cell to toggle obstacles (blocked paths).
            </p>
          </UICard>
        </div>

        {/* Right Column: Dynamic Programming Equation & Code Snippet */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Recurrence Relation Formula Card */}
          <UICard className="p-6 bg-slate-900/90 border-slate-800 rounded-2xl shadow-xl space-y-4">
            <div className="flex items-center gap-2 text-white font-semibold text-lg">
              <Zap className="w-5 h-5 text-cyan-400" />
              <span>DP State Transition Formula</span>
            </div>

            <div className="p-4 bg-slate-950 border border-slate-800/80 rounded-xl font-mono text-xs text-slate-300 space-y-3">
              <div className="text-cyan-400 font-semibold text-sm">
                dp[r][c] = dp[r-1][c] + dp[r][c-1]
              </div>
              <p className="text-slate-400 text-xs font-sans leading-relaxed">
                The total unique paths reaching cell <span className="text-cyan-300 font-mono">(r, c)</span> is the sum of unique paths coming from the cell directly <b>above</b> and the cell directly <b>left</b>.
              </p>
            </div>
          </UICard>

          {/* Clean JavaScript DP Implementation */}
          <UICard className="p-6 bg-slate-900/90 border-slate-800 rounded-2xl shadow-xl space-y-3">
            <div className="flex items-center justify-between text-white font-semibold text-sm">
              <span className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-purple-400" />
                Algorithm Implementation
              </span>
              <Badge variant="outline" className="border-purple-500/30 text-purple-300 text-xs">
                Grid Pathfinding
              </Badge>
            </div>

            <pre className="p-4 bg-slate-950 border border-slate-800/80 rounded-xl font-mono text-[11px] text-purple-300 overflow-x-auto leading-relaxed">
{`function uniquePathsWithObstacles(obstacleGrid) {
  const m = obstacleGrid.length;
  const n = obstacleGrid[0].length;
  const dp = Array(m).fill(0).map(() => Array(n).fill(0));

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (obstacleGrid[r][c] === 1) {
        dp[r][c] = 0;
        continue;
      }
      if (r === 0 && c === 0) dp[0][0] = 1;
      else {
        const top = r > 0 ? dp[r - 1][c] : 0;
        const left = c > 0 ? dp[r][c - 1] : 0;
        dp[r][c] = top + left;
      }
    }
  }
  return dp[m - 1][n - 1];
}`}
            </pre>
          </UICard>

        </div>

      </div>

    </div>
  )
}