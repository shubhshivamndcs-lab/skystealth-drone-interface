
import React from 'react';
import { GameState } from '../types';

interface HUDProps {
  state: GameState;
  missionBrief: string;
}

const HUD: React.FC<HUDProps> = ({ state, missionBrief }) => {
  const batteryColor = state.battery > 50 ? 'bg-emerald-500' : state.battery > 20 ? 'bg-amber-500' : 'bg-red-500';

  return (
    <div className="flex flex-col gap-4 p-6 border-l border-emerald-500/20 w-80 bg-slate-900/40 backdrop-blur-md">
      <div className="border-b border-emerald-500/20 pb-4">
        <h1 className="text-2xl font-orbitron font-bold glow-text tracking-widest text-emerald-400">SKY STEALTH</h1>
        <p className="text-[10px] text-emerald-500/60 mt-1 uppercase">Advanced Courier Drone Interface v4.0.2</p>
      </div>

      <div className="space-y-6">
        {/* Battery Module */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-emerald-500/80 uppercase">Battery Level</span>
            <span className={`${state.battery <= 20 ? 'text-red-500 animate-pulse' : 'text-emerald-400'}`}>{state.battery}%</span>
          </div>
          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden border border-emerald-500/20">
            <div 
              className={`h-full transition-all duration-300 ${batteryColor}`}
              style={{ width: `${state.battery}%` }}
            ></div>
          </div>
        </div>

        {/* Status Module */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-800/50 p-3 border border-emerald-500/20 rounded">
            <div className="text-[10px] text-emerald-500/60 uppercase">Score</div>
            <div className="text-xl font-orbitron text-emerald-400">{state.score.toString().padStart(4, '0')}</div>
          </div>
          <div className="bg-slate-800/50 p-3 border border-emerald-500/20 rounded">
            <div className="text-[10px] text-emerald-500/60 uppercase">Level</div>
            <div className="text-xl font-orbitron text-cyan-400">{state.level}</div>
          </div>
        </div>

        {/* Coordinates */}
        <div className="bg-slate-800/50 p-3 border border-emerald-500/20 rounded">
          <div className="text-[10px] text-emerald-500/60 uppercase">Position Vectors</div>
          <div className="text-sm font-mono text-emerald-400">
            X: {state.dronePos.x.toFixed(2)} | Y: {state.dronePos.y.toFixed(2)}
          </div>
        </div>

        {/* Mission Briefing */}
        <div className="bg-emerald-950/20 p-4 border border-emerald-500/30 rounded min-h-[120px] flex flex-col">
          <div className="text-[10px] text-emerald-400 uppercase font-bold mb-2 flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full pulse"></div>
            Tactical AI Intel
          </div>
          <div className="text-xs text-emerald-300 italic leading-relaxed font-mono">
            {missionBrief ? `> ${missionBrief}` : '> ACCESSING ENCRYPTED SATELLITE FEED...'}
          </div>
        </div>

        {/* Controls Hint */}
        <div className="mt-auto pt-6 border-t border-emerald-500/10">
          <div className="text-[10px] text-emerald-500/40 uppercase mb-2">Manual Override</div>
          <div className="grid grid-cols-3 gap-1">
            <div className="col-start-2 border border-emerald-500/20 p-2 text-center text-xs opacity-50">W</div>
            <div className="row-start-2 border border-emerald-500/20 p-2 text-center text-xs opacity-50">A</div>
            <div className="row-start-2 border border-emerald-500/20 p-2 text-center text-xs opacity-50">S</div>
            <div className="row-start-2 border border-emerald-500/20 p-2 text-center text-xs opacity-50">D</div>
          </div>
          <p className="text-[9px] text-emerald-500/30 mt-2 text-center">Use Arrow Keys or WASD to navigate</p>
        </div>
      </div>
    </div>
  );
};

export default HUD;
