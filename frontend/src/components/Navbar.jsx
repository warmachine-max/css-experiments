import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Sparkles, Home as HomeIcon, Info } from 'lucide-react'

export default function Navbar() {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-purple-500 to-cyan-500 text-slate-950 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 fill-current" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-lg tracking-tight text-white flex items-center gap-1.5">
              DesignLab <span className="text-purple-400">Studio</span>
            </span>
          </div>
        </Link>

        {/* Global Navigation Links */}
        <nav className="flex items-center gap-1">
          <Link
            to="/"
            className={`px-3 py-1.5 rounded-xl text-sm font-medium flex items-center gap-2 transition-all ${
              isActive('/') 
                ? 'bg-slate-800 text-white border border-slate-700' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <HomeIcon className="w-4 h-4" />
            Launchpad
          </Link>

          <Link
            to="/about"
            className={`px-3 py-1.5 rounded-xl text-sm font-medium flex items-center gap-2 transition-all ${
              isActive('/about') 
                ? 'bg-slate-800 text-white border border-slate-700' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Info className="w-4 h-4" />
            About
          </Link>
        </nav>

      </div>
    </header>
  )
}