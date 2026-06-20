/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Wifi, Battery, Signal } from 'lucide-react';

interface PhoneFrameProps {
  children: React.ReactNode;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({ children }) => {
  // Static time or live ticking time matching the mock environment 22:15
  const [time, setTime] = React.useState('22:15');

  React.useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours().toString().padStart(2, '0');
      let minutes = now.getMinutes().toString().padStart(2, '0');
      setTime(`${hours}:${minutes}`);
    };
    // Initialize immediately
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative mx-auto max-w-[390px] w-full h-[812px] bg-[#02040a] rounded-[50px] shadow-[0_25px_70px_-15px_rgba(16,185,129,0.35)] border-[10px] border-[#1e293b] pointer-events-auto flex flex-col overflow-hidden ring-1 ring-emerald-500/30">
      
      {/* Glossy Bezel Highlight Lines */}
      <div className="absolute inset-x-0 top-0 h-[400px] bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none z-50"></div>
      
      {/* Top Speaker / Dynamic Island notch */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-32 h-[22px] bg-[#0f172a] rounded-full z-50 flex items-center justify-between px-3 border border-slate-800/40 shadow-inner">
        <div className="w-2 h-2 rounded-full bg-black border border-slate-900"></div>
        <div className="w-14 h-1 bg-slate-800 rounded-full"></div>
        <div className="w-3 h-3 rounded-full bg-emerald-500/20 flex items-center justify-center">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
        </div>
      </div>

      {/* Screen Header Indicators */}
      <div className="w-full h-11 bg-[#02040a] flex items-end justify-between px-6 pb-1.5 z-40 relative select-none">
        <span className="text-[12px] font-bold font-mono tracking-wide text-white/90">
          {time}
        </span>
        <div className="flex items-center gap-1.5 text-white/95">
          <Signal className="w-3.5 h-3.5 text-emerald-400" strokeWidth={2.5} />
          <Wifi className="w-3.5 h-3.5 text-emerald-400" strokeWidth={2.5} />
          <div className="flex items-center gap-0.5">
            <span className="text-[9px] font-mono font-bold text-white/85">98%</span>
            <Battery className="w-4 h-4 fill-emerald-400 text-emerald-400 rotate-0" strokeWidth={1.5} />
          </div>
        </div>
      </div>

      {/* Actual App Viewport Container */}
      <div className="flex-1 w-full bg-[#02040a] relative overflow-y-auto overflow-x-hidden flex flex-col scrollbar-none">
        {children}
      </div>

      {/* Home Gesture Grabber Indicator bar at bot */}
      <div className="w-full h-5 bg-[#02040a] flex items-center justify-center pb-1 z-50 select-none">
        <div className="w-28 h-1 bg-white/30 rounded-full hover:bg-white/50 transition-colors"></div>
      </div>
    </div>
  );
};
