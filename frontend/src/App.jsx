import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from '@/components/Navbar'

// Core Pages (src/pages/)
import Home from '@/pages/Home'
import About from '@/pages/About'
import ColorLab from '@/pages/ColorLab'
import DpLab from '@/pages/DpLab'
import ChessLab from '@/pages/ChessLab'
import GridLab from '@/pages/GridLab'
import AlgoBench from '@/pages/AlgoBench'
import Studio from '@/pages/Studio'
import RadarLab from '@/pages/RadarLab'

// Interactive Heavy Labs (src/labs/)
import GraphLab from '@/labs/GraphLab'
import SiliconLab from '@/labs/SiliconLab'
import CricketLab from '@/labs/CricketLab'
import SystemLab from '@/labs/SystemLab'
import ArrayLab from '@/labs/ArrayLab'
import AudioLab from '@/labs/AudioLab'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-purple-500 selection:text-white">
      {/* Navbar sits safely inside BrowserRouter context */}
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <Routes>
          {/* Core Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/color-lab" element={<ColorLab />} />
          <Route path="/dp-lab" element={<DpLab />} />
          <Route path="/chess-lab" element={<ChessLab />} />
          <Route path="/grid-lab" element={<GridLab />} />
          <Route path="/algo-bench" element={<AlgoBench />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/radar-lab" element={<RadarLab />} />

          {/* Labs */}
          <Route path="/graph-lab" element={<GraphLab />} />
          <Route path="/silicon-lab" element={<SiliconLab />} />
          <Route path="/cricket-lab" element={<CricketLab />} />
          <Route path="/system-lab" element={<SystemLab />} />
          <Route path="/array-lab" element={<ArrayLab />} />
          <Route path="/audio-lab" element={<AudioLab />} />
        </Routes>
      </main>
    </div>
  )
}