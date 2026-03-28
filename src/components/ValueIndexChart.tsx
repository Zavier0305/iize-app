'use client';

import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface ValueIndexPoint {
  time: string;
  value: number;
}

const data: ValueIndexPoint[] = [
  { time: '09:00', value: 100 },
  { time: '10:00', value: 112 },
  { time: '11:00', value: 108 },
  { time: '12:00', value: 125 },
  { time: '13:00', value: 140 },
  { time: '14:00', value: 135 },
  { time: '15:00', value: 158 },
];

export default function ValueIndexChart() {
  return (
    <div className="w-full h-[300px] bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h3 className="text-sm font-medium text-zinc-500">IIZE 価値指数</h3>
          <p className="text-2xl font-bold text-indigo-600">Ƶ 158.42</p>
        </div>
        <div className="text-right text-xs text-emerald-500 font-bold bg-emerald-50 dark:bg-emerald-950/30 px-2 py-1 rounded">
          +12.4%
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis 
            dataKey="time" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 10, fill: '#64748b' }} 
          />
          <YAxis 
            hide 
            domain={['dataMin - 10', 'dataMax + 10']}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#18181b', 
              border: 'none', 
              borderRadius: '8px',
              fontSize: '12px',
              color: '#fff'
            }}
            itemStyle={{ color: '#818cf8' }}
          />
          <Area 
            type="monotone" 
            dataKey="value" 
            stroke="#6366f1" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorValue)" 
            animationDuration={1500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
