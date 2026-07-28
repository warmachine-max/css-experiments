import React from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Palette, Droplet, Sun } from 'lucide-react'

export default function ColorLab() {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
          Color & Mesh Lab
        </h1>
        <p className="text-slate-400">
          Interactive design playground showcasing Tailwind v4 background effects.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-slate-900/40 border-slate-800 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-cyan-400 text-lg flex items-center gap-2">
              <Droplet className="w-4 h-4" />
              Glassmorphism
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-slate-300 text-sm">
              Layered backdrop blur filters combined with semi-transparent borders.
            </CardDescription>
            <Badge variant="outline" className="mt-4 border-cyan-500/40 text-cyan-300">
              backdrop-blur-xl
            </Badge>
          </CardContent>
        </Card>

        <Card className="bg-slate-900/40 border-slate-800 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-purple-400 text-lg flex items-center gap-2">
              <Palette className="w-4 h-4" />
              Mesh Gradients
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-slate-300 text-sm">
              Ambient blurred circles floating behind the layout grid.
            </CardDescription>
            <Badge variant="outline" className="mt-4 border-purple-500/40 text-purple-300">
              blur-3xl
            </Badge>
          </CardContent>
        </Card>

        <Card className="bg-slate-900/40 border-slate-800 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-pink-400 text-lg flex items-center gap-2">
              <Sun className="w-4 h-4" />
              Text Gradients
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-slate-300 text-sm">
              Multi-stop background gradients clipped directly onto heading text.
            </CardDescription>
            <Badge variant="outline" className="mt-4 border-pink-500/40 text-pink-300">
              bg-clip-text
            </Badge>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}