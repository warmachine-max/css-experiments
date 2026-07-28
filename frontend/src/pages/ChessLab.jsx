import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { 
  Crown, 
  RotateCcw, 
  Swords, 
  Shield, 
  Trophy, 
  TrendingUp, 
  History,
  Info,
  Cpu,
  Zap,
  ChevronRight,
  ShieldAlert
} from 'lucide-react'

// Initial standard board setup
const INITIAL_BOARD = [
  ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'],
  ['p', 'p', 'p', 'p', 'p', 'p', 'p', 'p'],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],
  ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R']
]

const PRESET_PUZZLES = [
  {
    id: 'knight-fork',
    title: 'Knight Fork Strategy',
    difficulty: 'Intermediate',
    description: 'White to move. Find the royal fork target square.',
    theme: 'Attacking / Tactical',
    board: [
      ['r', null, 'b', 'q', 'k', 'b', null, 'r'],
      ['p', 'p', 'p', null, 'p', 'p', 'p', 'p'],
      [null, null, 'n', null, null, 'n', null, null],
      [null, null, null, 'p', null, null, null, null],
      [null, null, null, null, 'P', null, null, null],
      [null, null, 'N', null, null, null, null, null],
      ['P', 'P', 'P', 'P', null, 'P', 'P', 'P'],
      ['R', null, 'B', 'Q', 'K', 'B', null, 'R']
    ]
  },
  {
    id: 'solid-defense',
    title: 'Solid Counter-Punching Setup',
    difficulty: 'Advanced',
    description: 'Black holds a tight defensive structure waiting for overextensions.',
    theme: 'Defensive / Positional',
    board: [
      ['r', null, 'b', 'q', 'k', null, null, 'r'],
      ['p', 'p', 'p', 'b', 'p', 'p', 'p', 'p'],
      [null, null, 'n', 'p', null, 'n', null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, 'B', 'P', 'P', null, null, null],
      [null, null, 'N', null, null, 'N', null, null],
      ['P', 'P', 'P', null, null, 'P', 'P', 'P'],
      ['R', null, 'B', 'Q', 'K', null, null, 'R']
    ]
  }
]

const PIECE_SYMBOLS = {
  K: '♔', Q: '♕', R: '♖', B: '♗', N: '♘', P: '♙',
  k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟'
}

export default function ChessLab() {
  const [board, setBoard] = useState(INITIAL_BOARD)
  const [selectedCell, setSelectedCell] = useState(null)
  const [moveHistory, setMoveHistory] = useState(['1. e4 e5', '2. Nf3 Nc6'])
  const [evalScore, setEvalScore] = useState('+0.4')
  const [engineDepth, setEngineDepth] = useState(14)

  const handleCellClick = (row, col) => {
    if (selectedCell && selectedCell[0] === row && selectedCell[1] === col) {
      setSelectedCell(null)
      return
    }
    
    if (selectedCell) {
      const [fromRow, fromCol] = selectedCell
      const newBoard = board.map(r => [...r])
      const piece = newBoard[fromRow][fromCol]
      
      newBoard[fromRow][fromCol] = null
      newBoard[row][col] = piece
      
      setBoard(newBoard)
      setSelectedCell(null)
      setMoveHistory(prev => [...prev, `Move -> [${row}, ${col}]`])
    } else if (board[row][col]) {
      setSelectedCell([row, col])
    }
  }

  const loadPreset = (puzzle) => {
    setBoard(puzzle.board)
    setSelectedCell(null)
  }

  const resetBoard = () => {
    setBoard(INITIAL_BOARD)
    setSelectedCell(null)
    setMoveHistory(['1. e4 e5', '2. Nf3 Nc6'])
  }

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-6 rounded-2xl backdrop-blur-xl">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge className="bg-amber-500/10 text-amber-400 border-amber-500/30 px-3 py-1">
              Tactical & Endgame Studio
            </Badge>
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30 px-3 py-1">
              Depth: {engineDepth}
            </Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
            <Swords className="w-8 h-8 text-amber-400" /> Chess Lab
          </h1>
          <p className="text-slate-400 mt-1 text-sm">
            Interactive tactical pattern analyzer, endgame calculator, and defensive counter-attack visualizer.
          </p>
        </div>

        <Button 
          onClick={resetBoard}
          variant="outline"
          className="border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-700 hover:text-white rounded-xl gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Reset Board
        </Button>
      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Board Display */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <Card className="p-6 bg-slate-900/90 border-slate-800 rounded-3xl w-full flex flex-col items-center shadow-2xl">
            
            <div className="w-full mb-4 flex items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <Cpu className="w-4 h-4 text-cyan-400" />
                <span>Engine Evaluation:</span>
                <span className="text-emerald-400 font-mono text-sm">{evalScore}</span>
              </div>
              <div className="text-xs text-slate-400">
                Depth {engineDepth} | Stockfish Engine
              </div>
            </div>

            {/* 8x8 Board Container with Distinct Outer & Inner Grid Borders */}
            <div className="grid grid-cols-8 grid-rows-8 w-full max-w-[480px] aspect-square rounded-xl overflow-hidden border-4 border-slate-700/80 shadow-2xl bg-slate-950">
              {board.map((row, rIdx) =>
                row.map((cell, cIdx) => {
                  const isDark = (rIdx + cIdx) % 2 === 1
                  const isSelected = selectedCell && selectedCell[0] === rIdx && selectedCell[1] === cIdx
                  
                  return (
                    <button
                      key={`${rIdx}-${cIdx}`}
                      onClick={() => handleCellClick(rIdx, cIdx)}
                      className={`
                        flex items-center justify-center text-3xl sm:text-4xl font-bold transition-all relative select-none cursor-pointer
                        border border-slate-800/80
                        ${isDark ? 'bg-slate-900 hover:bg-slate-800' : 'bg-slate-800/50 hover:bg-slate-700/60'}
                        ${isSelected ? 'ring-4 ring-cyan-400 z-10 bg-cyan-950/80' : ''}
                      `}
                    >
                      {/* Grid Rank numbers (1-8) */}
                      {cIdx === 0 && (
                        <span className="absolute top-0.5 left-1 text-[9px] text-slate-500 font-mono pointer-events-none">
                          {8 - rIdx}
                        </span>
                      )}

                      {/* Grid File letters (a-h) */}
                      {rIdx === 7 && (
                        <span className="absolute bottom-0.5 right-1 text-[9px] text-slate-500 font-mono pointer-events-none">
                          {String.fromCharCode(97 + cIdx)}
                        </span>
                      )}

                      <span className={cell && cell === cell.toUpperCase() ? 'text-amber-200 filter drop-shadow-md' : 'text-slate-300 filter drop-shadow-md'}>
                        {cell ? PIECE_SYMBOLS[cell] : ''}
                      </span>
                    </button>
                  )
                })
              )}
            </div>

            <p className="text-xs text-slate-500 mt-4 text-center">
              Click a piece to select, then click a square to move or test tactical paths.
            </p>
          </Card>
        </div>

        {/* Right Sidebar */}
        <div className="lg:col-span-5 space-y-6">
          <Card className="p-6 bg-slate-900/90 border-slate-800 rounded-2xl shadow-xl">
            <div className="flex items-center gap-2 text-white font-semibold mb-4 text-lg">
              <Zap className="w-5 h-5 text-amber-400" />
              <span>Tactical Scenarios & Drills</span>
            </div>
            
            <div className="space-y-3">
              {PRESET_PUZZLES.map((puzzle) => (
                <div
                  key={puzzle.id}
                  onClick={() => loadPreset(puzzle)}
                  className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 hover:border-cyan-500/50 transition-all cursor-pointer group flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm text-slate-200 group-hover:text-cyan-400 transition-colors">
                      {puzzle.title}
                    </span>
                    <Badge variant="outline" className="border-amber-500/30 text-amber-300 text-xs">
                      {puzzle.difficulty}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-400">
                    {puzzle.description}
                  </p>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                    <span>{puzzle.theme}</span>
                    <span className="flex items-center text-cyan-400 group-hover:translate-x-1 transition-transform">
                      Load Setup <ChevronRight className="w-3 h-3 ml-1" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 bg-slate-900/90 border-slate-800 rounded-2xl shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-white flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-purple-400" />
                Move Log
              </span>
              <span className="text-xs text-slate-500 font-mono">
                {moveHistory.length} Moves
              </span>
            </div>

            <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl h-28 overflow-y-auto font-mono text-xs text-slate-300 space-y-1">
              {moveHistory.map((m, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="text-slate-600">[{idx + 1}]</span>
                  <span>{m}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Calculation Engine Depth</span>
                <span className="text-cyan-400 font-mono">{engineDepth} Ply</span>
              </div>
              <input
                type="range"
                min="8"
                max="24"
                value={engineDepth}
                onChange={(e) => setEngineDepth(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>
          </Card>
        </div>

      </div>

    </div>
  )
}