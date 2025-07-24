import React, { useState } from 'react'
import { Sidebar } from './Sidebar'
import { User, Settings, LogOut, LayoutDashboard } from 'lucide-react'
import { Link } from 'wouter'

interface WaterSystemLayoutProps {
  children: React.ReactNode
  title: string
  subtitle: string
}

export function WaterSystemLayout({ children, title, subtitle }: WaterSystemLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 
                    text-white flex relative overflow-hidden">
      
      {/* Matrix Rain Background */}
      <div className="fixed inset-0 pointer-events-none opacity-5 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-950/20 via-slate-950/50 to-slate-950/80"></div>
      </div>
      
      {/* Sidebar */}
      <Sidebar 
        collapsed={sidebarCollapsed} 
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} 
      />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col relative z-10">
        
        {/* Top Header */}
        <header className="bg-slate-900/80 border-b border-slate-700/50 backdrop-blur-sm 
                          px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-white">{title}</h1>
            <p className="text-sm text-slate-400">{subtitle}</p>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* User Info */}
            <div className="flex items-center space-x-3 text-sm">
              <span className="text-slate-300">Production Manager</span>
              <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 
                              rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex items-center space-x-2">
              <Link href="/dashboard-editor">
                <button className="flex items-center px-3 py-2 rounded-lg bg-gradient-to-r from-cyan-600/20 to-blue-600/20 
                                   border border-cyan-500/30 text-cyan-400 hover:from-cyan-600/30 
                                   hover:to-blue-600/30 transition-all duration-300 group text-xs">
                  <LayoutDashboard className="h-3 w-3 mr-1.5 group-hover:rotate-12 transition-transform duration-300" />
                  <span className="font-medium">Dashboard Editor</span>
                </button>
              </Link>
              <button className="p-2 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 
                                 text-slate-400 hover:text-cyan-400 transition-colors">
                <Settings className="h-4 w-4" />
              </button>
              <button className="p-2 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 
                                 text-slate-400 hover:text-red-400 transition-colors">
                <LogOut className="h-4 w-4" />
              </button>
            </div>
            
            {/* Timestamp */}
            <div className="text-xs text-slate-500 border-l border-slate-700 pl-4">
              <div>Thursday, July 24, 2025</div>
              <div className="text-cyan-400">11:42 AM +03</div>
            </div>
          </div>
        </header>
        
        {/* Page Content */}
        <main className="flex-1 overflow-auto p-6 relative">
          
          {/* Background Grid Pattern */}
          <div className="absolute inset-0 pointer-events-none opacity-5">
            <div className="w-full h-full" 
                 style={{
                   backgroundImage: `linear-gradient(rgba(0,188,212,0.1) 1px, transparent 1px),
                                    linear-gradient(90deg, rgba(0,188,212,0.1) 1px, transparent 1px)`,
                   backgroundSize: '50px 50px'
                 }}>
            </div>
          </div>
          
          {/* Content Container */}
          <div className="relative z-10 max-w-full">
            {children}
          </div>
          
          {/* Floating Particles */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-cyan-400/30 rounded-full animate-float"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 10}s`,
                  animationDuration: `${15 + Math.random() * 10}s`
                }}
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}