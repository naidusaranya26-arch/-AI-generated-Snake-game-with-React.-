/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Terminal, Database, Activity, ShieldAlert, Cpu, Power } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const handleScoreChange = (newScore: number) => {
    setScore(newScore);
    if (newScore > highScore) {
      setHighScore(newScore);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-black overflow-hidden flex flex-col font-mono selection:bg-neon-magenta selection:text-black">
      {/* Background Layer */}
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="static-noise" />
      <div className="scanline" />
      
      {/* Header */}
      <header className="relative z-10 p-4 flex items-center justify-between border-b-4 border-neon-magenta bg-black/80 tearing">
        <div className="flex items-center gap-4">
          <div className="p-1 bg-neon-magenta text-black animate-pulse">
            <Terminal className="w-8 h-8" />
          </div>
          <div className="flex flex-col">
            <h1 
              className="text-4xl font-display font-black tracking-tighter text-neon-cyan glitch-text uppercase"
              data-text="GLITCH_RHYTHM_v2.0"
            >
              GLITCH_RHYTHM_v2.0
            </h1>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-neon-lime animate-pulse" />
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-neon-cyan/80">
                KERNEL_STATE: STABLE_OVERRIDE
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-4 md:gap-12">
          <div className="flex flex-col items-end border-r-2 border-neon-cyan pr-4">
            <span className="text-[10px] text-neon-magenta uppercase font-bold tracking-widest">METRIC_A</span>
            <span className="text-3xl font-display font-bold text-neon-cyan leading-none">
              {score.toString().padStart(5, '0')}
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-neon-cyan uppercase font-bold tracking-widest">MAX_RECORDED</span>
            <span className="text-3xl font-display font-bold text-neon-magenta leading-none">
              {highScore.toString().padStart(5, '0')}
            </span>
          </div>
        </div>
      </header>

      {/* Main Game Area */}
      <main className="relative z-10 flex-1 flex items-center justify-center p-4">
        <div className="relative">
          {/* Jarring Border Framing */}
          <div className="absolute -inset-4 border-[10px] border-neon-cyan opacity-10 pointer-events-none" />
          <div className="absolute -inset-1 border-2 border-neon-magenta animate-pulse pointer-events-none" />
          
          <div className="relative z-10 p-0 bg-black border-4 border-neon-cyan shadow-[0_0_50px_rgba(0,255,255,0.3)]">
            <div className="absolute top-0 right-0 p-1 bg-neon-cyan text-black font-display font-bold text-xs uppercase z-20">
              SECURE_VIEWPORT
            </div>
            <SnakeGame onScoreChange={handleScoreChange} />
          </div>

          {/* Side Info Panels */}
          <div className="absolute -left-48 top-0 hidden xl:flex flex-col gap-4 w-40 text-[10px] font-mono text-neon-cyan/50 uppercase tracking-widest">
            <div className="p-2 border border-neon-cyan/20 bg-dark-surface">
              <div className="flex items-center gap-2 mb-2 text-neon-cyan">
                <Database className="w-3 h-3" /> DATA_NODE_01
              </div>
              <div className="h-1 bg-white/5 w-full">
                <div className="h-full bg-neon-magenta w-2/3 animate-pulse" />
              </div>
            </div>
            <div className="p-2 border border-neon-cyan/20 bg-dark-surface">
              <div className="flex items-center gap-2 mb-2 text-neon-magenta">
                <ShieldAlert className="w-3 h-3" /> THREAT_LEVEL: LOW
              </div>
              <div className="space-y-1">
                <div className="h-1 bg-neon-magenta/20 w-full" />
                <div className="h-1 bg-neon-magenta/20 w-3/4" />
                <div className="h-1 bg-neon-magenta/20 w-1/2" />
              </div>
            </div>
          </div>

          <div className="absolute -right-48 top-20 hidden xl:flex flex-col gap-4 w-40 text-[10px] font-mono text-neon-magenta/50 uppercase tracking-widest">
            <div className="p-2 border border-neon-magenta/20 bg-dark-surface rotate-2">
              <div className="flex items-center gap-2 mb-2 text-neon-cyan">
                <Cpu className="w-3 h-3" /> BUFFER_LOAD
              </div>
              <div className="grid grid-cols-4 gap-1">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="aspect-square bg-neon-cyan/20" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Music Player Footer */}
      <footer className="relative z-10 p-0">
        <div className="h-1 w-full bg-neon-magenta">
          <motion.div 
            className="h-full bg-neon-cyan w-1/3"
            animate={{ x: ["0%", "200%", "0%"] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />
        </div>
        <MusicPlayer />
        <div className="p-1 px-4 bg-neon-cyan text-black font-mono text-[9px] uppercase tracking-[0.5em] flex justify-between items-center">
          <span>CONNECTION_ESTABLISHED // SYS_AUTH_SUCCEEDED</span>
          <div className="flex gap-4">
            <span className="flex items-center gap-1">
              <Power className="w-3 h-3" /> SHUTDOWN
            </span>
            <span className="flex items-center gap-1">
              <Activity className="w-3 h-3" /> LATENCY: 14MS
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}


