import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowRight, 
  Grid, 
  Crown, 
  BarChart3, 
  Palette, 
  Radio, 
  Cpu, 
  Trophy,
  Server,
  Search,
  Network,
  Binary,
  Volume2,
  Droplet
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

// Complete Registry mapping both src/pages/ and src/labs/
const LABS_REGISTRY = [
  // --- Heavy Labs (src/labs/) ---
  {
    id: 'cricket-lab',
    title: 'Cricket Analytics Lab',
    description: 'Match telemetry, live win probability engine, chase scenario simulator, and player metrics.',
    route: '/cricket-lab',
    category: 'Analytics',
    sourceFolder: 'labs',
    badge: 'Match Analytics',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    icon: Trophy,
    iconColor: 'text-emerald-400',
    btnGradient: 'from-emerald-500 to-teal-600'
  },
  {
    id: 'silicon-lab',
    title: 'Silicon & Semiconductor Lab',
    description: 'Transistor density modeler (MTr/mm²), lithography gate scaling, and thermal TDP power curves.',
    route: '/silicon-lab',
    category: 'Hardware',
    sourceFolder: 'labs',
    badge: 'GAAFET & FinFET',
    badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
    icon: Cpu,
    iconColor: 'text-cyan-400',
    btnGradient: 'from-cyan-500 to-indigo-600'
  },
  {
    id: 'system-lab',
    title: 'Full-Stack System Lab',
    description: 'End-to-end request lifecycle tracer, Redis cache hit-ratio simulator, and DB latency tuner.',
    route: '/system-lab',
    category: 'Systems',
    sourceFolder: 'labs',
    badge: 'Architecture',
    badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
    icon: Server,
    iconColor: 'text-purple-400',
    btnGradient: 'from-purple-500 to-pink-600'
  },
  {
    id: 'graph-lab',
    title: 'Graph Theory Lab',
    description: 'Interactive node graph traversal visualizer (Dijkstra, BFS, DFS) with edge weights.',
    route: '/graph-lab',
    category: 'Algorithms',
    sourceFolder: 'labs',
    badge: 'Graph Algorithms',
    badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
    icon: Network,
    iconColor: 'text-blue-400',
    btnGradient: 'from-blue-500 to-cyan-600'
  },
  {
    id: 'array-lab',
    title: 'Array & Pointer Studio',
    description: 'Two-pointer technique explorer, sliding window tracker, and memory buffer operations.',
    route: '/array-lab',
    category: 'Algorithms',
    sourceFolder: 'labs',
    badge: 'Data Structures',
    badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
    icon: Binary,
    iconColor: 'text-indigo-400',
    btnGradient: 'from-indigo-500 to-purple-600'
  },
  {
    id: 'audio-lab',
    title: 'Audio Waveform Lab',
    description: 'Real-time WebAudio synthesis, frequency spectrum visualizer, and oscillator controls.',
    route: '/audio-lab',
    category: 'Simulation',
    sourceFolder: 'labs',
    badge: 'Signal Processing',
    badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    icon: Volume2,
    iconColor: 'text-amber-400',
    btnGradient: 'from-amber-500 to-yellow-600'
  },

  // --- Core Pages (src/pages/) ---
  {
    id: 'dp-lab',
    title: 'DP Lab',
    description: 'Dynamic Programming state transitions and visual memoization table tracker.',
    route: '/dp-lab',
    category: 'Algorithms',
    sourceFolder: 'pages',
    badge: 'Algorithm Studio',
    badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
    icon: Cpu,
    iconColor: 'text-cyan-400',
    btnGradient: 'from-cyan-500 to-blue-600'
  },
  {
    id: 'chess-lab',
    title: 'Chess Tactical Lab',
    description: 'Interactive chessboard engine, tactical position evaluator, and move history tracker.',
    route: '/chess-lab',
    category: 'Simulation',
    sourceFolder: 'pages',
    badge: 'Game Theory',
    badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    icon: Crown,
    iconColor: 'text-amber-400',
    btnGradient: 'from-amber-500 to-orange-600'
  },
  {
    id: 'grid-lab',
    title: 'Grid DP & Path Studio',
    description: '2D matrix state space explorer with dynamic obstacles and unique path solver.',
    route: '/grid-lab',
    category: 'Algorithms',
    sourceFolder: 'pages',
    badge: '2D Matrix',
    badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
    icon: Grid,
    iconColor: 'text-purple-400',
    btnGradient: 'from-purple-500 to-indigo-600'
  },
  {
    id: 'algo-bench',
    title: 'Sorting Algo Bench',
    description: 'Step-by-step array benchmark visualizer comparing operations and complexities.',
    route: '/algo-bench',
    category: 'Algorithms',
    sourceFolder: 'pages',
    badge: 'Benchmark',
    badgeColor: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
    icon: BarChart3,
    iconColor: 'text-rose-400',
    btnGradient: 'from-rose-500 to-pink-600'
  },
  {
    id: 'studio',
    title: 'Glass & Mesh Studio',
    description: 'Multi-color ambient mesh gradients, refraction blurs, and instant CSS exporter.',
    route: '/studio',
    category: 'Design',
    sourceFolder: 'pages',
    badge: 'UI Design Lab',
    badgeColor: 'bg-pink-500/10 text-pink-400 border-pink-500/30',
    icon: Palette,
    iconColor: 'text-pink-400',
    btnGradient: 'from-pink-500 to-purple-600'
  },
  {
    id: 'radar-lab',
    title: 'Defense & Radar Lab',
    description: 'Polar SVG radar scope, track signatures, and aerospace specification analyzer.',
    route: '/radar-lab',
    category: 'Simulation',
    sourceFolder: 'pages',
    badge: 'Aerospace & Radar',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    icon: Radio,
    iconColor: 'text-emerald-400',
    btnGradient: 'from-emerald-500 to-teal-600'
  },
  {
    id: 'color-lab',
    title: 'Color Palette Lab',
    description: 'HUE space harmonic generator, accessibility contrast checker, and palette exporter.',
    route: '/color-lab',
    category: 'Design',
    sourceFolder: 'pages',
    badge: 'Color Science',
    badgeColor: 'bg-teal-500/10 text-teal-400 border-teal-500/30',
    icon: Droplet,
    iconColor: 'text-teal-400',
    btnGradient: 'from-teal-500 to-cyan-600'
  }
]

const CATEGORIES = ['All', 'Algorithms', 'Systems', 'Hardware', 'Analytics', 'Simulation', 'Design']

export default function Home() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  // Dynamic filter matching title, description, or badge
  const filteredLabs = LABS_REGISTRY.filter((lab) => {
    const matchesCategory = activeCategory === 'All' || lab.category === activeCategory
    const matchesSearch = 
      lab.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lab.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lab.badge.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesCategory && matchesSearch
  })

  return (
    <div className="space-y-10 animate-in fade-in duration-300 pb-16">
      
      {/* Hero Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto pt-4">
        <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/30 px-3 py-1 font-mono text-xs">
          Interactive Design, Engineering & Algo Suite
        </Badge>
        <h1 className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
          DesignLab Studio Launchpad
        </h1>
        <p className="text-slate-400 text-lg leading-relaxed">
          Select any studio launchpad below to explore interactive algorithm visualizers, match telemetry engines, distributed system tracers, semiconductor simulators, and aerospace radar modules.
        </p>
      </div>

      {/* Toolbar: Search + Category Filters */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl backdrop-blur-xl">
        
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search studios & labs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-purple-500/80 transition-all"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`
                px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer
                ${activeCategory === cat
                  ? 'bg-purple-500 text-white shadow-md shadow-purple-500/20'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>

      {/* Grid of Labs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLabs.map((lab) => {
          const IconComponent = lab.icon

          return (
            <Card 
              key={lab.id} 
              className="bg-slate-900/60 border-slate-800/80 backdrop-blur-xl hover:border-slate-700 transition-all flex flex-col justify-between shadow-xl group"
            >
              <CardHeader className="space-y-3">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Badge className={`${lab.badgeColor} border px-2.5 py-0.5 text-[11px]`}>
                      {lab.badge}
                    </Badge>
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                      src/{lab.sourceFolder}
                    </span>
                  </div>
                  <IconComponent className={`w-6 h-6 ${lab.iconColor} transition-transform group-hover:scale-110 duration-200`} />
                </div>
                <CardTitle className="text-slate-100 text-xl font-bold">
                  {lab.title}
                </CardTitle>
                <CardDescription className="text-slate-400 text-xs leading-relaxed">
                  {lab.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-2">
                <Button 
                  onClick={() => navigate(lab.route)}
                  className={`w-full bg-gradient-to-r ${lab.btnGradient} hover:opacity-90 gap-2 cursor-pointer text-white font-semibold rounded-xl`}
                >
                  Launch Studio
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Empty Search Result Fallback */}
      {filteredLabs.length === 0 && (
        <div className="text-center py-12 space-y-3 bg-slate-900/40 border border-slate-800 rounded-3xl">
          <p className="text-slate-400 text-base">No labs found matching "{searchQuery}"</p>
          <Button 
            variant="outline" 
            onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
            className="border-slate-700 text-slate-300 rounded-xl"
          >
            Clear Filters
          </Button>
        </div>
      )}

    </div>
  )
}