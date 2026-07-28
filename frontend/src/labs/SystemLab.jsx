import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import {
  Server,
  Database,
  Zap,
  Sliders,
  RotateCcw,
  Activity,
  Layers,
  HardDrive,
  Globe,
  ArrowRight,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Cpu
} from 'lucide-react'

export default function SystemLab() {
  // System Latency Settings (in milliseconds)
  const [networkLatency, setNetworkLatency] = useState(25) // Client to Gateway
  const [gatewayLatency, setGatewayLatency] = useState(10) // Auth & Rate Limit
  const [cacheLatency, setCacheLatency] = useState(2)     // Redis Lookup
  const [dbLatency, setDbLatency] = useState(85)        // PostgreSQL Query
  const [cacheHitRatio, setCacheHitRatio] = useState(80)  // % Hit Rate

  // Simulation State
  const [isSimulating, setIsSimulating] = useState(false)
  const [activeStep, setActiveStep] = useState(0) // 0: Idle, 1: Network, 2: Gateway, 3: Cache, 4: DB (if miss), 5: Complete
  const [lastRequestResult, setLastRequestResult] = useState(null)

  // Derived Metrics
  const isCacheHit = lastRequestResult ? lastRequestResult.wasCacheHit : true
  const totalLatencyP95 = isCacheHit
    ? networkLatency + gatewayLatency + cacheLatency
    : networkLatency + gatewayLatency + cacheLatency + dbLatency

  // Throughput Estimation (Requests Per Second per Worker Thread)
  const estimatedRPS = Math.round(1000 / (totalLatencyP95 || 1))

  // Trigger Interactive Request Simulation
  const handleRunRequest = () => {
    if (isSimulating) return
    setIsSimulating(true)
    setActiveStep(1)

    // Determine cache hit/miss based on configured ratio
    const hit = Math.random() * 100 <= cacheHitRatio

    // Animate lifecycle step by step
    setTimeout(() => {
      setActiveStep(2) // Gateway
      setTimeout(() => {
        setActiveStep(3) // Cache check
        if (hit) {
          setTimeout(() => {
            setActiveStep(5) // Finished (Cache Hit)
            setLastRequestResult({ wasCacheHit: true, latency: networkLatency + gatewayLatency + cacheLatency })
            setIsSimulating(false)
          }, 300)
        } else {
          setTimeout(() => {
            setActiveStep(4) // DB query (Cache Miss)
            setTimeout(() => {
              setActiveStep(5) // Finished (Cache Miss)
              setLastRequestResult({ wasCacheHit: false, latency: networkLatency + gatewayLatency + cacheLatency + dbLatency })
              setIsSimulating(false)
            }, 400)
          }, 300)
        }
      }, 300)
    }, 300)
  }

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-6 rounded-2xl backdrop-blur-xl">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30 px-3 py-1">
              Distributed Systems Engineering
            </Badge>
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30 px-3 py-1">
              p95 Latency & Throughput Simulator
            </Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
            <Server className="w-8 h-8 text-emerald-400" /> Full-Stack Architecture & System Lab
          </h1>
          <p className="text-slate-400 mt-1 text-sm">
            Trace end-to-end request lifecycles, simulate Redis cache hit-ratio effects, and model database query bottleneck overhead.
          </p>
        </div>

        <Button 
          onClick={() => {
            setNetworkLatency(25)
            setGatewayLatency(10)
            setCacheLatency(2)
            setDbLatency(85)
            setCacheHitRatio(80)
            setActiveStep(0)
            setLastRequestResult(null)
          }}
          variant="outline"
          className="border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-700 hover:text-white rounded-xl gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Reset Architecture
        </Button>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Request Lifecycle Visualizer Dashboard */}
        <div className="lg:col-span-8 space-y-6">
          <Card className="p-6 bg-slate-900/90 border-slate-800 rounded-3xl shadow-2xl space-y-6">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <span className="text-lg font-bold text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-cyan-400" /> Request Lifecycle Flow Tracer
              </span>

              <Button
                onClick={handleRunRequest}
                disabled={isSimulating}
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl gap-2 shadow-lg shadow-emerald-500/20 cursor-pointer"
              >
                <Zap className="w-4 h-4 fill-current" />
                {isSimulating ? 'Tracing Request...' : 'Send Test Request'}
              </Button>
            </div>

            {/* Architecture Pipeline Map */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 relative pt-2">
              
              {/* Step 1: Client */}
              <div className={`p-4 rounded-2xl border transition-all ${activeStep === 1 ? 'bg-cyan-500/20 border-cyan-400 text-white shadow-lg shadow-cyan-500/10 scale-105' : 'bg-slate-950 border-slate-800 text-slate-400'}`}>
                <div className="flex items-center justify-between mb-2">
                  <Globe className="w-5 h-5 text-cyan-400" />
                  <span className="text-[10px] font-mono text-slate-500">{networkLatency} ms</span>
                </div>
                <span className="font-bold text-sm block text-white">Client Browser</span>
                <span className="text-[10px] text-slate-500 block mt-1">DNS & Edge RTT</span>
              </div>

              {/* Step 2: API Gateway */}
              <div className={`p-4 rounded-2xl border transition-all ${activeStep === 2 ? 'bg-purple-500/20 border-purple-400 text-white shadow-lg shadow-purple-500/10 scale-105' : 'bg-slate-950 border-slate-800 text-slate-400'}`}>
                <div className="flex items-center justify-between mb-2">
                  <Layers className="w-5 h-5 text-purple-400" />
                  <span className="text-[10px] font-mono text-slate-500">{gatewayLatency} ms</span>
                </div>
                <span className="font-bold text-sm block text-white">API Gateway</span>
                <span className="text-[10px] text-slate-500 block mt-1">Auth & Rate Limit</span>
              </div>

              {/* Step 3: Redis Cache */}
              <div className={`p-4 rounded-2xl border transition-all ${activeStep === 3 ? 'bg-amber-500/20 border-amber-400 text-white shadow-lg shadow-amber-500/10 scale-105' : 'bg-slate-950 border-slate-800 text-slate-400'}`}>
                <div className="flex items-center justify-between mb-2">
                  <Zap className="w-5 h-5 text-amber-400" />
                  <span className="text-[10px] font-mono text-slate-500">{cacheLatency} ms</span>
                </div>
                <span className="font-bold text-sm block text-white">Redis Cache</span>
                <span className="text-[10px] text-slate-500 block mt-1">{cacheHitRatio}% Hit Ratio</span>
              </div>

              {/* Step 4: Primary DB */}
              <div className={`p-4 rounded-2xl border transition-all ${activeStep === 4 ? 'bg-rose-500/20 border-rose-400 text-white shadow-lg shadow-rose-500/10 scale-105' : 'bg-slate-950 border-slate-800 text-slate-400'}`}>
                <div className="flex items-center justify-between mb-2">
                  <Database className="w-5 h-5 text-rose-400" />
                  <span className="text-[10px] font-mono text-slate-500">{dbLatency} ms</span>
                </div>
                <span className="font-bold text-sm block text-white">PostgreSQL DB</span>
                <span className="text-[10px] text-slate-500 block mt-1">Indexed Query</span>
              </div>

            </div>

            {/* Live Metrics Telemetry Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Theoretical p95 Latency</span>
                <p className="text-2xl font-mono font-bold text-cyan-400 mt-1">{totalLatencyP95} ms</p>
                <span className="text-[10px] text-slate-400 font-mono">End-to-End Response Time</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Estimated Throughput</span>
                <p className="text-2xl font-mono font-bold text-emerald-400 mt-1">{estimatedRPS} RPS</p>
                <span className="text-[10px] text-slate-400 font-mono">per application instance</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Cache Efficiency</span>
                <p className="text-2xl font-mono font-bold text-amber-400 mt-1">{cacheHitRatio}%</p>
                <span className="text-[10px] text-slate-400 font-mono">Hit vs DB Offload Ratio</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider block">DB Query Penalty</span>
                <p className="text-2xl font-mono font-bold text-rose-400 mt-1">+{dbLatency} ms</p>
                <span className="text-[10px] text-slate-400 font-mono">on Cache Miss</span>
              </div>
            </div>

            {/* Request Execution Result Log */}
            {lastRequestResult && (
              <div className={`p-4 rounded-2xl border flex items-center justify-between ${lastRequestResult.wasCacheHit ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-amber-500/10 border-amber-500/30 text-amber-300'}`}>
                <div className="flex items-center gap-3">
                  {lastRequestResult.wasCacheHit ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-amber-400" />
                  )}
                  <div>
                    <span className="font-bold text-sm">
                      {lastRequestResult.wasCacheHit ? 'Cache Hit (200 OK)' : 'Cache Miss -> DB Query Executed (200 OK)'}
                    </span>
                    <p className="text-xs text-slate-400">Total duration: {lastRequestResult.latency} ms</p>
                  </div>
                </div>
                <Badge variant="outline" className={lastRequestResult.wasCacheHit ? 'border-emerald-500/50 text-emerald-300' : 'border-amber-500/50 text-amber-300'}>
                  {lastRequestResult.wasCacheHit ? 'REDIS MEMORY' : 'DISK READ'}
                </Badge>
              </div>
            )}

          </Card>
        </div>

        {/* Right System Tuning Controls Panel */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="p-6 bg-slate-900/90 border-slate-800 rounded-2xl shadow-xl space-y-5">
            <div className="flex items-center gap-2 text-white font-semibold mb-2">
              <Sliders className="w-5 h-5 text-emerald-400" />
              <span>System Latency Tuning</span>
            </div>

            {/* Cache Hit Ratio Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Redis Cache Hit Ratio</span>
                <span className="text-amber-400 font-mono">{cacheHitRatio}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={cacheHitRatio}
                onChange={(e) => setCacheHitRatio(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
            </div>

            {/* Database Latency Slider */}
            <div className="space-y-1.5 pt-2 border-t border-slate-800">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Database Query Latency</span>
                <span className="text-rose-400 font-mono">{dbLatency} ms</span>
              </div>
              <input
                type="range"
                min="10"
                max="300"
                step="5"
                value={dbLatency}
                onChange={(e) => setDbLatency(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-400"
              />
            </div>

            {/* Client Network RTT Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Network RTT (Edge to Client)</span>
                <span className="text-cyan-400 font-mono">{networkLatency} ms</span>
              </div>
              <input
                type="range"
                min="5"
                max="150"
                step="5"
                value={networkLatency}
                onChange={(e) => setNetworkLatency(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* API Gateway Processing Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-400">
                <span>API Gateway Processing</span>
                <span className="text-purple-400 font-mono">{gatewayLatency} ms</span>
              </div>
              <input
                type="range"
                min="2"
                max="50"
                step="1"
                value={gatewayLatency}
                onChange={(e) => setGatewayLatency(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400"
              />
            </div>

            {/* Redis Lookup Latency Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Redis In-Memory Lookup</span>
                <span className="text-emerald-400 font-mono">{cacheLatency} ms</span>
              </div>
              <input
                type="range"
                min="1"
                max="15"
                step="1"
                value={cacheLatency}
                onChange={(e) => setCacheLatency(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
            </div>

          </Card>
        </div>

      </div>

    </div>
  )
}