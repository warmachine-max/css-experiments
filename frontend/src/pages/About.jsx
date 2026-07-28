import React from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Cpu, Zap, Layers, ShieldCheck } from 'lucide-react'

export default function About() {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          About DesignLab
        </h1>
        <p className="text-slate-400">
          Modern frontend stack built for speed, responsiveness, and clean architecture.
        </p>
      </div>

      <Card className="bg-slate-900/40 border-slate-800 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-slate-100 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-cyan-400" />
            Environment Tech Stack
          </CardTitle>
          <CardDescription>Core tools powering this application</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-800/80 flex items-center gap-3">
              <Zap className="w-5 h-5 text-purple-400" />
              <div>
                <span className="text-slate-400 block text-xs">Framework</span>
                <span className="font-semibold text-slate-200">React 19 + Vite</span>
              </div>
            </div>

            <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-800/80 flex items-center gap-3">
              <Layers className="w-5 h-5 text-cyan-400" />
              <div>
                <span className="text-slate-400 block text-xs">Styling</span>
                <span className="font-semibold text-slate-200">Tailwind CSS v4</span>
              </div>
            </div>

            <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-800/80 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-pink-400" />
              <div>
                <span className="text-slate-400 block text-xs">Components</span>
                <span className="font-semibold text-slate-200">shadcn/ui</span>
              </div>
            </div>

            <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-800/80 flex items-center gap-3">
              <Cpu className="w-5 h-5 text-emerald-400" />
              <div>
                <span className="text-slate-400 block text-xs">Routing</span>
                <span className="font-semibold text-slate-200">React Router v7</span>
              </div>
            </div>
          </div>

          <div className="flex gap-2 pt-6">
            <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/30">Client SPA</Badge>
            <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">Zero Delay</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}