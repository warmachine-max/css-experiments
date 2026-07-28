import React, { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import {
  Network,
  Play,
  RotateCcw,
  Zap,
  Plus,
  Trash2,
  Sliders,
  CheckCircle2,
  HelpCircle,
  Activity,
  ArrowRight,
  Info
} from 'lucide-react'

// Initial default graph preset
const INITIAL_NODES = [
  { id: 'A', x: 100, y: 120 },
  { id: 'B', x: 260, y: 80 },
  { id: 'C', x: 260, y: 240 },
  { id: 'D', x: 420, y: 120 },
  { id: 'E', x: 420, y: 260 },
  { id: 'F', x: 560, y: 180 }
]

const INITIAL_EDGES = [
  { from: 'A', to: 'B', weight: 4 },
  { from: 'A', to: 'C', weight: 2 },
  { from: 'B', to: 'C', weight: 1 },
  { from: 'B', to: 'D', weight: 5 },
  { from: 'C', to: 'D', weight: 8 },
  { from: 'C', to: 'E', weight: 10 },
  { from: 'D', to: 'E', weight: 2 },
  { from: 'D', to: 'F', weight: 6 },
  { from: 'E', to: 'F', weight: 3 }
]

export default function GraphLab() {
  const [nodes, setNodes] = useState(INITIAL_NODES)
  const [edges, setEdges] = useState(INITIAL_EDGES)
  
  // Selection & Mode State
  const [selectedNode, setSelectedNode] = useState(null)
  const [startNode, setStartNode] = useState('A')
  const [targetNode, setTargetNode] = useState('F')
  const [edgeWeightInput, setEdgeWeightInput] = useState(3)
  const [activeAlgo, setActiveAlgo] = useState('dijkstra') // 'dijkstra' | 'bfs' | 'dfs'

  // Algorithm Step Playback State
  const [visitedNodes, setVisitedNodes] = useState([])
  const [activeEdges, setActiveEdges] = useState([])
  const [finalPath, setFinalPath] = useState([])
  const [distances, setDistances] = useState({})
  const [logMessages, setLogMessages] = useState(['Select an algorithm and press Run to visualize.'])
  const [isRunning, setIsRunning] = useState(false)
  const [speed, setSpeed] = useState(600) // ms step delay

  const canvasRef = useRef(null)

  // Reset graph to default
  const resetGraph = () => {
    setNodes(INITIAL_NODES)
    setEdges(INITIAL_EDGES)
    setSelectedNode(null)
    clearExecutionState()
  }

  const clearExecutionState = () => {
    setVisitedNodes([])
    setActiveEdges([])
    setFinalPath([])
    setDistances({})
    setIsRunning(false)
    setLogMessages(['Graph reset. Ready for algorithm run.'])
  }

  // Handle clicking on canvas to add a new node
  const handleCanvasClick = (e) => {
    if (isRunning) return
    const rect = canvasRef.current.getBoundingClientRect()
    const x = Math.round(e.clientX - rect.left)
    const y = Math.round(e.clientY - rect.top)

    // Ensure click isn't on an existing node
    const clickedExisting = nodes.some(
      (n) => Math.hypot(n.x - x, n.y - y) < 30
    )

    if (!clickedExisting && nodes.length < 12) {
      const nextLabel = String.fromCharCode(65 + nodes.length) // A, B, C...
      const newNode = { id: nextLabel, x, y }
      setNodes((prev) => [...prev, newNode])
      setSelectedNode(null)
    }
  }

  // Handle clicking a node to select or connect edges
  const handleNodeClick = (nodeId, e) => {
    e.stopPropagation()
    if (isRunning) return

    if (!selectedNode) {
      setSelectedNode(nodeId)
    } else if (selectedNode === nodeId) {
      setSelectedNode(null) // deselect
    } else {
      // Toggle or Add Edge between selectedNode and clicked nodeId
      const existingIdx = edges.findIndex(
        (e) =>
          (e.from === selectedNode && e.to === nodeId) ||
          (e.from === nodeId && e.to === selectedNode)
      )

      if (existingIdx >= 0) {
        // Remove edge if clicked again
        setEdges((prev) => prev.filter((_, idx) => idx !== existingIdx))
      } else {
        // Add new edge with current weight
        setEdges((prev) => [
          ...prev,
          { from: selectedNode, to: nodeId, weight: Number(edgeWeightInput) }
        ])
      }
      setSelectedNode(null)
    }
  }

  // Dijkstra's Shortest Path Algorithm Visualization
  const runDijkstra = async () => {
    setIsRunning(true)
    setVisitedNodes([])
    setActiveEdges([])
    setFinalPath([])

    const dist = {}
    const prev = {}
    const unvisited = new Set(nodes.map((n) => n.id))

    nodes.forEach((n) => {
      dist[n.id] = Infinity
      prev[n.id] = null
    })
    dist[startNode] = 0
    setDistances({ ...dist })

    setLogMessages([`Initialized Dijkstra starting at Node ${startNode}.`])

    while (unvisited.size > 0) {
      // Find unvisited node with smallest distance
      let current = null
      let minDist = Infinity
      unvisited.forEach((nodeId) => {
        if (dist[nodeId] < minDist) {
          minDist = dist[nodeId]
          current = nodeId
        }
      })

      if (!current || dist[current] === Infinity) break

      unvisited.delete(current)
      setVisitedNodes((p) => [...p, current])
      setLogMessages((prevLogs) => [
        `Visiting Node ${current} (Current Min Distance: ${dist[current]})`,
        ...prevLogs
      ])

      if (current === targetNode) {
        setLogMessages((prevLogs) => [
          `Target Node ${targetNode} reached! Constructing shortest path...`,
          ...prevLogs
        ])
        break
      }

      // Check neighbors
      const neighbors = edges.filter(
        (e) => e.from === current || e.to === current
      )

      for (const edge of neighbors) {
        const neighborId = edge.from === current ? edge.to : edge.from
        if (unvisited.has(neighborId)) {
          setActiveEdges([{ from: current, to: neighborId }])
          await new Promise((r) => setTimeout(r, speed))

          const newDist = dist[current] + edge.weight
          if (newDist < dist[neighborId]) {
            dist[neighborId] = newDist
            prev[neighborId] = current
            setDistances({ ...dist })
            setLogMessages((prevLogs) => [
              `Updated distance for Node ${neighborId}: ${newDist} (via ${current})`,
              ...prevLogs
            ])
          }
        }
      }
    }

    // Reconstruct Path
    const path = []
    let curr = targetNode
    if (dist[targetNode] !== Infinity) {
      while (curr) {
        path.unshift(curr)
        curr = prev[curr]
      }
      setFinalPath(path)
      setLogMessages((prevLogs) => [
        `SUCCESS: Shortest Path (${path.join(' → ')}) with Total Weight: ${dist[targetNode]}`,
        ...prevLogs
      ])
    } else {
      setLogMessages((prevLogs) => [
        `NO PATH FOUND: Target Node ${targetNode} is unreachable from ${startNode}.`,
        ...prevLogs
      ])
    }

    setIsRunning(false)
  }

  // BFS Traversal
  const runBFS = async () => {
    setIsRunning(true)
    setVisitedNodes([])
    setActiveEdges([])
    setFinalPath([])

    const queue = [startNode]
    const visited = new Set([startNode])
    const parent = {}

    setVisitedNodes([startNode])
    setLogMessages([`Starting BFS Traversal from Node ${startNode}.`])

    while (queue.length > 0) {
      const current = queue.shift()
      setLogMessages((prev) => [`Dequeued Node ${current}`, ...prev])

      if (current === targetNode) {
        setLogMessages((prev) => [`Found Target Node ${targetNode}!`, ...prev])
        break
      }

      const neighbors = edges
        .filter((e) => e.from === current || e.to === current)
        .map((e) => (e.from === current ? e.to : e.from))

      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor)
          parent[neighbor] = current
          queue.push(neighbor)
          
          setActiveEdges([{ from: current, to: neighbor }])
          setVisitedNodes(Array.from(visited))
          await new Promise((r) => setTimeout(r, speed))
        }
      }
    }

    // Path reconstruction
    if (visited.has(targetNode)) {
      const path = []
      let curr = targetNode
      while (curr) {
        path.unshift(curr)
        curr = parent[curr]
      }
      setFinalPath(path)
    }

    setIsRunning(false)
  }

  const handleExecute = () => {
    if (activeAlgo === 'dijkstra') runDijkstra()
    else if (activeAlgo === 'bfs') runBFS()
  }

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-6 rounded-2xl backdrop-blur-xl">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30 px-3 py-1">
              Interactive Canvas Studio
            </Badge>
            <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/30 px-3 py-1">
              Pathfinding & Graph Theory
            </Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
            <Network className="w-8 h-8 text-cyan-400" /> Graph & Tree Algo Studio
          </h1>
          <p className="text-slate-400 mt-1 text-sm">
            Place nodes, assign weighted edges, and visualize shortest paths and graph traversals in real-time.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            onClick={resetGraph}
            variant="outline"
            disabled={isRunning}
            className="border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-700 hover:text-white rounded-xl gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Reset Graph
          </Button>
          <Button
            onClick={handleExecute}
            disabled={isRunning}
            className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold rounded-xl gap-2 shadow-lg shadow-cyan-500/20 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-slate-950" /> Run Visualizer
          </Button>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Graph Canvas Container */}
        <div className="lg:col-span-8 flex flex-col items-center">
          <Card className="p-6 bg-slate-900/90 border-slate-800 rounded-3xl w-full flex flex-col items-center shadow-2xl relative">
            
            {/* Canvas Status & Instructions Bar */}
            <div className="w-full mb-4 flex items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
              <span className="text-slate-400 flex items-center gap-2">
                <Info className="w-4 h-4 text-cyan-400" />
                {selectedNode
                  ? `Selected [Node ${selectedNode}]. Click another node to connect/disconnect edge.`
                  : 'Click empty area to add node | Click node to select/connect edges.'}
              </span>
              <span className="text-slate-500 font-mono">{nodes.length} Nodes | {edges.length} Edges</span>
            </div>

            {/* Interactive SVG / Canvas Area */}
            <div
              ref={canvasRef}
              onClick={handleCanvasClick}
              className="w-full h-[420px] bg-slate-950 border-2 border-slate-800 rounded-2xl relative overflow-hidden cursor-crosshair select-none"
            >
              <svg className="w-full h-full absolute inset-0 pointer-events-none">
                {/* Render Edges */}
                {edges.map((edge, idx) => {
                  const fromNode = nodes.find((n) => n.id === edge.from)
                  const toNode = nodes.find((n) => n.id === edge.to)
                  if (!fromNode || !toNode) return null

                  const isActive = activeEdges.some(
                    (ae) =>
                      (ae.from === edge.from && ae.to === edge.to) ||
                      (ae.from === edge.to && ae.to === edge.from)
                  )

                  const isPath =
                    finalPath.length > 1 &&
                    finalPath.some((nodeId, pIdx) => {
                      if (pIdx === finalPath.length - 1) return false
                      const next = finalPath[pIdx + 1]
                      return (
                        (nodeId === edge.from && next === edge.to) ||
                        (nodeId === edge.to && next === edge.from)
                      )
                    })

                  const midX = (fromNode.x + toNode.x) / 2
                  const midY = (fromNode.y + toNode.y) / 2

                  return (
                    <g key={idx}>
                      <line
                        x1={fromNode.x}
                        y1={fromNode.y}
                        x2={toNode.x}
                        y2={toNode.y}
                        stroke={
                          isPath
                            ? '#38bdf8'
                            : isActive
                            ? '#f59e0b'
                            : '#334155'
                        }
                        strokeWidth={isPath ? 4 : isActive ? 3 : 2}
                        strokeDasharray={isActive ? '6 6' : 'none'}
                        className="transition-all duration-300"
                      />
                      {/* Edge Weight Pill */}
                      <rect
                        x={midX - 12}
                        y={midY - 10}
                        width="24"
                        height="20"
                        rx="6"
                        fill="#0f172a"
                        stroke="#1e293b"
                      />
                      <text
                        x={midX}
                        y={midY + 4}
                        fill="#94a3b8"
                        fontSize="11"
                        fontWeight="bold"
                        textAnchor="middle"
                      >
                        {edge.weight}
                      </text>
                    </g>
                  )
                })}
              </svg>

              {/* Render Nodes */}
              {nodes.map((node) => {
                const isSelected = selectedNode === node.id
                const isVisited = visitedNodes.includes(node.id)
                const isStart = node.id === startNode
                const isTarget = node.id === targetNode
                const isFinalPath = finalPath.includes(node.id)

                let bgColor = 'bg-slate-900 border-slate-700 text-slate-200'
                if (isFinalPath) bgColor = 'bg-cyan-500 border-cyan-300 text-slate-950 font-bold shadow-lg shadow-cyan-500/50'
                else if (isVisited) bgColor = 'bg-amber-500/20 border-amber-500 text-amber-300'
                else if (isSelected) bgColor = 'bg-purple-600 border-purple-400 text-white ring-4 ring-purple-500/30'

                return (
                  <div
                    key={node.id}
                    onClick={(e) => handleNodeClick(node.id, e)}
                    style={{ left: `${node.x}px`, top: `${node.y}px` }}
                    className={`
                      absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full border-2
                      flex flex-col items-center justify-center text-sm font-semibold cursor-pointer transition-all duration-300
                      ${bgColor}
                    `}
                  >
                    <span>{node.id}</span>
                    {distances[node.id] !== undefined && (
                      <span className="text-[9px] font-mono opacity-80">
                        {distances[node.id] === Infinity ? '∞' : distances[node.id]}
                      </span>
                    )}
                    {/* Start / Target Badge Indicators */}
                    {isStart && (
                      <span className="absolute -top-2 bg-emerald-500 text-[8px] text-slate-950 px-1.5 py-0.5 rounded-full font-bold">
                        START
                      </span>
                    )}
                    {isTarget && (
                      <span className="absolute -bottom-2 bg-rose-500 text-[8px] text-white px-1.5 py-0.5 rounded-full font-bold">
                        TARGET
                      </span>
                    )}
                  </div>
                )
              })}
            </div>

          </Card>
        </div>

        {/* Right Sidebar Controls & Execution Console */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Algorithm Settings Panel */}
          <Card className="p-6 bg-slate-900/90 border-slate-800 rounded-2xl shadow-xl space-y-4">
            <div className="flex items-center gap-2 text-white font-semibold mb-2">
              <Sliders className="w-5 h-5 text-cyan-400" />
              <span>Algorithm Parameters</span>
            </div>

            {/* Algorithm Selector */}
            <div className="space-y-1.5">
              <label className="text-xs text-slate-400">Select Algorithm</label>
              <select
                value={activeAlgo}
                onChange={(e) => setActiveAlgo(e.target.value)}
                disabled={isRunning}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                <option value="dijkstra">Dijkstra's Shortest Path</option>
                <option value="bfs">Breadth-First Search (BFS)</option>
              </select>
            </div>

            {/* Start & Target Selectors */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400">Start Node</label>
                <select
                  value={startNode}
                  onChange={(e) => setStartNode(e.target.value)}
                  disabled={isRunning}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs text-slate-200"
                >
                  {nodes.map((n) => (
                    <option key={n.id} value={n.id}>
                      Node {n.id}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-400">Target Node</label>
                <select
                  value={targetNode}
                  onChange={(e) => setTargetNode(e.target.value)}
                  disabled={isRunning}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs text-slate-200"
                >
                  {nodes.map((n) => (
                    <option key={n.id} value={n.id}>
                      Node {n.id}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Default Edge Weight Input for New Connections */}
            <div className="space-y-1.5 pt-2 border-t border-slate-800">
              <div className="flex justify-between text-xs text-slate-400">
                <span>New Connection Weight</span>
                <span className="text-cyan-400 font-mono">{edgeWeightInput}</span>
              </div>
              <input
                type="range"
                min="1"
                max="15"
                value={edgeWeightInput}
                onChange={(e) => setEdgeWeightInput(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* Speed Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Step Speed</span>
                <span className="text-amber-400 font-mono">{speed} ms</span>
              </div>
              <input
                type="range"
                min="100"
                max="1200"
                step="100"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
            </div>
          </Card>

          {/* Real-time Execution Console */}
          <Card className="p-6 bg-slate-900/90 border-slate-800 rounded-2xl shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-400" />
                Execution Console
              </span>
              <Badge variant="outline" className="text-[10px] border-slate-700 text-slate-400">
                Live Trace
              </Badge>
            </div>

            <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl h-44 overflow-y-auto font-mono text-xs space-y-1 text-slate-300">
              {logMessages.map((log, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-slate-600 select-none">&gt;</span>
                  <span className={i === 0 ? 'text-cyan-300 font-medium' : 'text-slate-400'}>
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