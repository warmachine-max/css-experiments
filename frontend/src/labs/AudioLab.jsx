import React, { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import {
  Volume2,
  VolumeX,
  Play,
  Square,
  Sliders,
  Activity,
  Zap,
  Radio,
  Sparkles,
  Waves,
  RotateCcw
} from 'lucide-react'

export default function AudioLab() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [waveType, setWaveType] = useState('sine') // 'sine' | 'square' | 'sawtooth' | 'triangle'
  const [frequency, setFrequency] = useState(440) // A4 note
  const [gainValue, setGainValue] = useState(0.2) // Volume (0 to 1)
  const [detune, setDetune] = useState(0) // Cents (-100 to 100)
  const [visualMode, setVisualMode] = useState('waveform') // 'waveform' | 'spectrum'

  // Web Audio API refs
  const audioCtxRef = useRef(null)
  const oscRef = useRef(null)
  const gainNodeRef = useRef(null)
  const analyserRef = useRef(null)
  const canvasRef = useRef(null)
  const animFrameRef = useRef(null)

  // Toggle Audio Playback
  const toggleAudio = () => {
    if (isPlaying) {
      stopAudio()
    } else {
      startAudio()
    }
  }

  const startAudio = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext
      audioCtxRef.current = new AudioContext()

      const ctx = audioCtxRef.current
      if (ctx.state === 'suspended') {
        ctx.resume()
      }

      // Create Oscillator & Gain & Analyser
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      const analyser = ctx.createAnalyser()

      analyser.fftSize = 2048

      osc.type = waveType
      osc.frequency.setValueAtTime(frequency, ctx.currentTime)
      osc.detune.setValueAtTime(detune, ctx.currentTime)

      gain.gain.setValueAtTime(gainValue, ctx.currentTime)

      // Connect Graph: Oscillator -> Gain -> Analyser -> Destination
      osc.connect(gain)
      gain.connect(analyser)
      analyser.connect(ctx.destination)

      osc.start()

      oscRef.current = osc
      gainNodeRef.current = gain
      analyserRef.current = analyser
      setIsPlaying(true)

      drawCanvas()
    } catch (err) {
      console.error('Web Audio API error:', err)
    }
  }

  const stopAudio = () => {
    if (oscRef.current) {
      oscRef.current.stop()
      oscRef.current.disconnect()
      oscRef.current = null
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close()
      audioCtxRef.current = null
    }
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current)
    }
    setIsPlaying(false)
  }

  // Live audio param updates
  useEffect(() => {
    if (isPlaying && oscRef.current && gainNodeRef.current && audioCtxRef.current) {
      const ctx = audioCtxRef.current
      oscRef.current.type = waveType
      oscRef.current.frequency.setValueAtTime(frequency, ctx.currentTime)
      oscRef.current.detune.setValueAtTime(detune, ctx.currentTime)
      gainNodeRef.current.gain.setValueAtTime(gainValue, ctx.currentTime)
    }
  }, [waveType, frequency, gainValue, detune, isPlaying])

  // Canvas Oscilloscope & Frequency Spectrum Rendering
  const drawCanvas = () => {
    if (!canvasRef.current || !analyserRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const analyser = analyserRef.current

    const width = canvas.width
    const height = canvas.height
    const bufferLength = analyser.frequencyBinCount
    const dataArray = new Uint8Array(bufferLength)

    const render = () => {
      animFrameRef.current = requestAnimationFrame(render)

      ctx.fillStyle = '#020617' // slate-950
      ctx.fillRect(0, 0, width, height)

      if (visualMode === 'waveform') {
        analyser.getByteTimeDomainData(dataArray)

        ctx.lineWidth = 2
        ctx.strokeStyle = '#38bdf8' // cyan-400
        ctx.beginPath()

        const sliceWidth = width / bufferLength
        let x = 0

        for (let i = 0; i < bufferLength; i++) {
          const v = dataArray[i] / 128.0
          const y = (v * height) / 2

          if (i === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)

          x += sliceWidth
        }

        ctx.lineTo(width, height / 2)
        ctx.stroke()
      } else {
        // Frequency Spectrum
        analyser.getByteFrequencyData(dataArray)

        const barWidth = (width / bufferLength) * 2.5
        let x = 0

        for (let i = 0; i < bufferLength; i++) {
          const barHeight = (dataArray[i] / 255) * height

          const gradient = ctx.createLinearGradient(0, height, 0, height - barHeight)
          gradient.addColorStop(0, '#10b981') // emerald-500
          gradient.addColorStop(0.5, '#38bdf8') // cyan-400
          gradient.addColorStop(1, '#a855f7') // purple-500

          ctx.fillStyle = gradient
          ctx.fillRect(x, height - barHeight, barWidth, barHeight)

          x += barWidth + 1
        }
      }
    }

    render()
  }

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      stopAudio()
    }
  }, [])

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-6 rounded-2xl backdrop-blur-xl">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/30 px-3 py-1">
              Web Audio API Sandbox
            </Badge>
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30 px-3 py-1">
              HTML5 Canvas Visualizer
            </Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
            <Radio className="w-8 h-8 text-purple-400" /> Audio & Spectrum Lab
          </h1>
          <p className="text-slate-400 mt-1 text-sm">
            Real-time audio synth wave generator, oscilloscope frequency analysis, and signal visualizer.
          </p>
        </div>

        <Button
          onClick={toggleAudio}
          className={`
            font-semibold rounded-xl gap-2 shadow-lg cursor-pointer transition-all
            ${isPlaying 
              ? 'bg-rose-500 hover:bg-rose-400 text-white shadow-rose-500/20' 
              : 'bg-purple-500 hover:bg-purple-400 text-slate-950 shadow-purple-500/20'
            }
          `}
        >
          {isPlaying ? (
            <>
              <VolumeX className="w-4 h-4" /> Stop Synth
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4" /> Start Synth
            </>
          )}
        </Button>
      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Canvas Visualizer Screen */}
        <div className="lg:col-span-8 flex flex-col items-center">
          <Card className="p-6 bg-slate-900/90 border-slate-800 rounded-3xl w-full flex flex-col items-center shadow-2xl relative">
            
            {/* Visual Mode Selector Bar */}
            <div className="w-full mb-4 flex items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  onClick={() => setVisualMode('waveform')}
                  variant={visualMode === 'waveform' ? 'default' : 'outline'}
                  className={visualMode === 'waveform' ? 'bg-cyan-500 text-slate-950 font-semibold' : 'border-slate-800 text-slate-400'}
                >
                  <Waves className="w-3.5 h-3.5 mr-1" /> Oscilloscope
                </Button>
                <Button
                  size="sm"
                  onClick={() => setVisualMode('spectrum')}
                  variant={visualMode === 'spectrum' ? 'default' : 'outline'}
                  className={visualMode === 'spectrum' ? 'bg-purple-500 text-slate-950 font-semibold' : 'border-slate-800 text-slate-400'}
                >
                  <Activity className="w-3.5 h-3.5 mr-1" /> Frequency Spectrum
                </Button>
              </div>

              <div className="text-xs font-mono text-slate-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                {isPlaying ? `${frequency} Hz | ${waveType.toUpperCase()}` : 'ENGINE OFFLINE'}
              </div>
            </div>

            {/* HTML5 Visualizer Canvas */}
            <div className="w-full h-[360px] bg-slate-950 border-2 border-slate-800 rounded-2xl overflow-hidden relative flex items-center justify-center">
              <canvas
                ref={canvasRef}
                width={720}
                height={360}
                className="w-full h-full block"
              />
              {!isPlaying && (
                <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center gap-3 text-slate-400">
                  <Volume2 className="w-12 h-12 text-slate-600 animate-bounce" />
                  <p className="text-sm">Click <span className="text-purple-400 font-semibold">Start Synth</span> to initiate Web Audio stream.</p>
                </div>
              )}
            </div>

          </Card>
        </div>

        {/* Right Sidebar Synth Controls */}
        <div className="lg:col-span-4 space-y-6">
          
          <Card className="p-6 bg-slate-900/90 border-slate-800 rounded-2xl shadow-xl space-y-5">
            <div className="flex items-center gap-2 text-white font-semibold mb-2">
              <Sliders className="w-5 h-5 text-purple-400" />
              <span>Oscillator Parameters</span>
            </div>

            {/* Waveform Selector */}
            <div className="space-y-1.5">
              <label className="text-xs text-slate-400">Waveform Shape</label>
              <div className="grid grid-cols-2 gap-2">
                {['sine', 'square', 'sawtooth', 'triangle'].map((type) => (
                  <Button
                    key={type}
                    onClick={() => setWaveType(type)}
                    variant="outline"
                    className={`
                      capitalize text-xs rounded-xl border-slate-800
                      ${waveType === type ? 'bg-purple-500/20 text-purple-300 border-purple-500/50' : 'bg-slate-950 text-slate-400'}
                    `}
                  >
                    {type}
                  </Button>
                ))}
              </div>
            </div>

            {/* Frequency Slider */}
            <div className="space-y-1.5 pt-2 border-t border-slate-800">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Frequency (Hz)</span>
                <span className="text-cyan-400 font-mono">{frequency} Hz</span>
              </div>
              <input
                type="range"
                min="100"
                max="2000"
                step="10"
                value={frequency}
                onChange={(e) => setFrequency(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* Gain Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Volume Gain</span>
                <span className="text-emerald-400 font-mono">{Math.round(gainValue * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.01"
                max="0.8"
                step="0.01"
                value={gainValue}
                onChange={(e) => setGainValue(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
            </div>

            {/* Pitch Detune Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Fine Pitch Detune</span>
                <span className="text-amber-400 font-mono">{detune} cents</span>
              </div>
              <input
                type="range"
                min="-100"
                max="100"
                step="1"
                value={detune}
                onChange={(e) => setDetune(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
            </div>
          </Card>

        </div>

      </div>

    </div>
  )
}