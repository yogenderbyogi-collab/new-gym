import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Minus } from 'lucide-react';

export default function Timer() {
  const [time, setTime] = useState(60);
  const [initialTime, setInitialTime] = useState(60);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isRunning && time > 0) {
      intervalRef.current = setInterval(() => {
        setTime(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, time]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const presets = [30, 60, 90, 120, 180, 300];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black mb-2">TIMER</h1>
        <p className="text-gray-400">Track your rest periods between sets.</p>
      </div>

      {/* Timer Display */}
      <div className="bg-[#111] border border-[#222] rounded-2xl p-10 text-center">
        <div className="relative w-48 h-48 mx-auto mb-6">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="54" fill="none" stroke="#1a1a1a" strokeWidth="6" />
            <circle
              cx="60" cy="60" r="54" fill="none"
              stroke="url(#timerGradient)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 54}`}
              strokeDashoffset={`${2 * Math.PI * 54 * (1 - time / initialTime)}`}
              className="transition-all duration-1000"
            />
            <defs>
              <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="100%" stopColor="#f97316" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-5xl font-mono font-bold">{formatTime(time)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => setTime(prev => Math.max(0, prev - 15))}
            className="w-12 h-12 bg-[#1a1a1a] border border-[#222] rounded-full flex items-center justify-center hover:border-red-500/30 transition-all"
          >
            <Minus size={18} />
          </button>
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="w-16 h-16 gradient-btn rounded-full flex items-center justify-center transition-all hover:scale-105"
          >
            {isRunning ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
          </button>
          <button
            onClick={() => { setIsRunning(false); setTime(initialTime); }}
            className="w-12 h-12 bg-[#1a1a1a] border border-[#222] rounded-full flex items-center justify-center hover:border-red-500/30 transition-all"
          >
            <RotateCcw size={18} />
          </button>
        </div>
      </div>

      {/* Presets */}
      <div>
        <p className="text-sm text-gray-400 mb-3">Quick Presets</p>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {presets.map((preset) => (
            <button
              key={preset}
              onClick={() => { setIsRunning(false); setTime(preset); setInitialTime(preset); }}
              className={`py-3 rounded-xl text-sm font-semibold transition-all ${
                initialTime === preset
                  ? 'bg-red-500 text-white'
                  : 'bg-[#111] border border-[#222] text-gray-400 hover:border-red-500/30'
              }`}
            >
              {formatTime(preset)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
