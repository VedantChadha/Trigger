import React, { useState } from 'react';
import {
  Calendar,
  Zap,
  TrendingUp,
  Activity,
  FileText,
} from 'lucide-react';

export default function FullScreenControlCenter() {
  const [activeSidebarTab, setActiveSidebarTab] = useState('Schedule');
  const [activeNavTab, setActiveNavTab] = useState('Dashboard');

  const sidebarOptions = [
    { name: 'Schedule', icon: Calendar },
    { name: 'Optimization', icon: Zap },
    { name: 'Elevation', icon: TrendingUp },
    { name: 'Consistency', icon: Activity },
    { name: 'Nutshell', icon: FileText },
  ];

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#0d0d0e] text-gray-100 flex flex-col font-sans">

      {/* Top Navigation Bar */}
      <header className="h-14 border-b border-gray-800 flex items-center justify-between px-6 bg-[#121214] shrink-0">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />

          <span className="font-mono text-sm tracking-widest uppercase font-bold text-emerald-400">
            [TRIGGER]
          </span>
        </div>

        <div className="flex gap-4">
          {['Dashboard', 'Profile'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveNavTab(tab)}
              className={`text-xs uppercase tracking-wider font-mono px-3 py-1.5 rounded transition-all ${
                activeNavTab === tab
                  ? 'bg-gray-800 text-white border border-gray-700'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex flex-1 flex-row min-h-0 overflow-hidden">

        {/* Sidebar */}
        <aside className="w-64 border-r border-gray-800 bg-[#121214] flex flex-col justify-between p-4 shrink-0">

          <div className="space-y-1">
            <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest px-3 mb-3">
              Core Matrix
            </div>

            {sidebarOptions.map((option) => {
              const Icon = option.icon;

              return (
                <button
                  key={option.name}
                  onClick={() => setActiveSidebarTab(option.name)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md font-mono text-xs tracking-wide transition-all ${
                    activeSidebarTab === option.name
                      ? 'bg-emerald-950/40 text-emerald-400 border-l-2 border-emerald-500 font-medium'
                      : 'text-gray-400 hover:bg-gray-900 hover:text-gray-200'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{option.name}</span>
                </button>
              );
            })}
          </div>

          <div className="border-t border-gray-800 pt-4 text-[10px] font-mono text-gray-500 text-center">
            SYS STATUS: ONLINE
          </div>

        </aside>

        {/* Main Panel */}
        <main className="flex-1 bg-[#09090b] flex flex-col min-w-0 overflow-hidden">

          {/* Context Header */}
          <div className="h-12 border-b border-gray-800/60 flex items-center justify-between px-8 bg-[#0d0d0e]/40 shrink-0">

            <h1 className="text-xs font-mono uppercase tracking-widest text-gray-400">
              Active Context //
              <span className="text-white font-bold ml-1">
                {activeSidebarTab}
              </span>
            </h1>

            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono bg-emerald-950 text-emerald-400 border border-emerald-800/50 px-2 py-0.5 rounded">
                AI OPTIMIZED ACTIVE
              </span>
            </div>

          </div>

          {/* Scrollable Content */}
          <div className="flex-1 p-8 overflow-y-auto min-h-0">

            <div className="max-w-5xl mx-auto space-y-6">

              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                <div className="border border-gray-800 bg-[#121214]/60 p-5 rounded-lg font-mono">
                  <div className="text-[11px] text-gray-500 uppercase">
                    Velocity Index
                  </div>

                  <div className="text-2xl font-bold text-emerald-400 mt-1">
                    94.2%
                  </div>
                </div>

                <div className="border border-gray-800 bg-[#121214]/60 p-5 rounded-lg font-mono">
                  <div className="text-[11px] text-gray-500 uppercase">
                    Cognitive Sync
                  </div>

                  <div className="text-2xl font-bold text-white mt-1">
                    Optimal
                  </div>
                </div>

                <div className="border border-gray-800 bg-[#121214]/60 p-5 rounded-lg font-mono">
                  <div className="text-[11px] text-gray-500 uppercase">
                    Stabilization Status
                  </div>

                  <div className="text-2xl font-bold text-purple-400 mt-1">
                    Locked
                  </div>
                </div>

              </div>

              {/* Viewport Panel */}
              <div className="border border-gray-800 bg-[#121214]/30 h-96 rounded-lg flex items-center justify-center border-dashed">

                <p className="text-xs font-mono text-gray-500">
                  [ Rendering Viewport Panel for {activeSidebarTab} ]
                </p>

              </div>

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}