/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TrendingUp, ArrowUpRight, ShieldCheck } from 'lucide-react';

interface ChartWidgetProps {
  pair: string;
  action: 'BUY LIMIT' | 'SELL LIMIT' | 'BUY' | 'SELL' | 'NONE';
  chartPath?: string;
  color?: string;
  showDetails?: boolean;
}

export const ChartWidget: React.FC<ChartWidgetProps> = ({
  pair,
  action,
  chartPath = 'M 10 100 Q 50 20, 100 80 T 200 40 T 300 120 T 380 30',
  color = '#10B981', // Emerald green
  showDetails = true,
}) => {
  const isLoss = action.includes('SELL');
  const themeColor = isLoss ? '#EF4444' : '#10B981'; // Red or Emerald
  const glowId = React.useMemo(() => `glow-${pair}-${Math.random().toString(36).substr(2, 9)}`, [pair]);

  return (
    <div className="relative overflow-hidden bg-slate-900/90 border border-slate-800 rounded-2xl p-4 text-white shadow-xl backdrop-blur-md">
      {/* Chart Background Grid Lines */}
      <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 opacity-5 pointer-events-none">
        {Array.from({ length: 24 }).map((_, i) => (
          <div key={i} className="border-t border-l border-slate-300"></div>
        ))}
      </div>

      {/* Header Info */}
      <div className="flex justify-between items-start mb-3 relative z-10">
        <div>
          <span className="text-xs font-mono text-slate-400 font-semibold tracking-wider">OUTLOOK</span>
          <h4 className="text-lg font-bold font-sans text-white tracking-tight flex items-center gap-1.5">
            {pair}
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 font-mono text-emerald-400 font-medium">FX / GOLD</span>
          </h4>
        </div>
        <div className="text-right">
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold font-sans tracking-wide uppercase shadow-lg ${
              action.includes('BUY')
                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full animate-ping ${action.includes('BUY') ? 'bg-emerald-400' : 'bg-rose-400'}`} />
            {action}
          </span>
        </div>
      </div>

      {/* Chart Canvas / SVG Graphic Area */}
      <div className="relative w-full h-[150px] my-3">
        {/* Draw the glow & line chart */}
        <svg className="w-full h-full overflow-visible" viewBox="0 0 380 150" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`${glowId}-grad`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={themeColor} stopOpacity="0.3" />
              <stop offset="100%" stopColor={themeColor} stopOpacity="0.0" />
            </linearGradient>
            <filter id={glowId}>
              <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor={themeColor} floodOpacity="0.6" />
            </filter>
          </defs>

          {/* Dotted horizontal support/resistance levels */}
          <line x1="0" y1="35" x2="380" y2="35" stroke="#334155" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="0" y1="110" x2="380" y2="110" stroke="#334155" strokeWidth="1" strokeDasharray="4 4" />

          {/* Price Label flags along levels */}
          <text x="345" y="30" fill="#64748B" className="text-[9px] font-mono">1.1240</text>
          <text x="345" y="105" fill="#10B981" className="text-[9px] font-mono">1.0850 (Buy Zone)</text>

          {/* Gradient fill area under the line */}
          <path
            d={`${chartPath} L 380 150 L 0 150 Z`}
            fill={`url(#${glowId}-grad)`}
            className="transition-all duration-1000 ease-in-out"
          />

          {/* The main green line stream */}
          <path
            d={chartPath}
            fill="none"
            stroke={themeColor}
            strokeWidth="3.5"
            strokeLinecap="round"
            filter={`url(#${glowId})`}
            className="transition-all duration-1000 ease-in-out"
          />

          {/* Animated pulsing checkpoint mark */}
          <circle cx="280" cy="80" r="6" fill={themeColor} className="animate-pulse" />
          <circle cx="280" cy="80" r="3" fill="#ffffff" />
        </svg>

        {/* Dynamic target HUD badges overlays */}
        <div className="absolute top-2 left-2 flex flex-col gap-1 pointer-events-none">
          <span className="bg-slate-950/80 backdrop-blur-md px-1.5 py-0.5 rounded border border-slate-800 text-[9px] font-mono text-emerald-400">
            Target: 1945.0
          </span>
          <span className="bg-slate-950/80 backdrop-blur-md px-1.5 py-0.5 rounded border border-slate-800 text-[9px] font-mono text-rose-500">
            Stop Loss: 1910.0
          </span>
        </div>
      </div>

      {/* Footer Metrics */}
      {showDetails && (
        <div className="grid grid-cols-3 gap-2 border-t border-slate-800/80 pt-3 mt-1 text-center font-mono text-[10.5px]">
          <div>
            <div className="text-slate-500 text-[9px] uppercase font-bold">Rasio Risk / Reward</div>
            <div className="text-emerald-400 font-bold mt-0.5 text-xs">1 : 2.5</div>
          </div>
          <div>
            <div className="text-slate-500 text-[9px] uppercase font-bold">Akurasi Win</div>
            <div className="text-white font-bold mt-0.5 text-xs flex items-center justify-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>85%</span>
            </div>
          </div>
          <div>
            <div className="text-slate-500 text-[9px] uppercase font-bold">Volume Trader</div>
            <div className="text-white font-bold mt-0.5 text-xs flex items-center justify-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5 text-blue-400" />
              <span>4.2K</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
