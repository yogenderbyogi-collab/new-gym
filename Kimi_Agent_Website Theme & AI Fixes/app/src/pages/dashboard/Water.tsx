import { useState } from 'react';
import { Droplets, Plus, Minus, RotateCcw } from 'lucide-react';

const GLASS_SIZE = 250;
const DAILY_GOAL = 3000;

export default function Water() {
  const [intake, setIntake] = useState(1250);
  const glasses = Math.floor(intake / GLASS_SIZE);
  const percentage = Math.min(100, (intake / DAILY_GOAL) * 100);

  const addWater = (amount: number) => {
    setIntake(prev => Math.min(prev + amount, DAILY_GOAL + 500));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black mb-2">WATER TRACKER</h1>
        <p className="text-gray-400">Stay hydrated throughout the day.</p>
      </div>

      {/* Main Display */}
      <div className="bg-[#111] border border-[#222] rounded-2xl p-8 text-center">
        <div className="relative w-40 h-40 mx-auto mb-6">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="54" fill="none" stroke="#1a1a1a" strokeWidth="8" />
            <circle
              cx="60" cy="60" r="54" fill="none"
              stroke="url(#waterGradient)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 54}`}
              strokeDashoffset={`${2 * Math.PI * 54 * (1 - percentage / 100)}`}
              className="transition-all duration-500"
            />
            <defs>
              <linearGradient id="waterGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <Droplets size={28} className="text-blue-400 mb-1" />
            <span className="text-2xl font-bold">{Math.round(percentage)}%</span>
          </div>
        </div>

        <p className="text-3xl font-bold mb-1">{intake} <span className="text-lg text-gray-500">/ {DAILY_GOAL} ml</span></p>
        <p className="text-gray-400 mb-4">{glasses} glasses consumed</p>

        <div className="h-3 bg-[#0a0a0a] rounded-full overflow-hidden max-w-xs mx-auto">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Quick Add */}
      <div className="grid grid-cols-3 gap-3">
        <button onClick={() => addWater(250)} className="bg-[#111] border border-[#222] rounded-xl p-4 hover:border-blue-500/30 transition-all">
          <Plus size={20} className="text-blue-400 mx-auto mb-2" />
          <p className="font-semibold text-sm">+250 ml</p>
          <p className="text-xs text-gray-500">1 Glass</p>
        </button>
        <button onClick={() => addWater(500)} className="bg-[#111] border border-[#222] rounded-xl p-4 hover:border-blue-500/30 transition-all">
          <Plus size={20} className="text-blue-400 mx-auto mb-2" />
          <p className="font-semibold text-sm">+500 ml</p>
          <p className="text-xs text-gray-500">2 Glasses</p>
        </button>
        <button onClick={() => addWater(750)} className="bg-[#111] border border-[#222] rounded-xl p-4 hover:border-blue-500/30 transition-all">
          <Plus size={20} className="text-blue-400 mx-auto mb-2" />
          <p className="font-semibold text-sm">+750 ml</p>
          <p className="text-xs text-gray-500">3 Glasses</p>
        </button>
      </div>

      {/* Adjust */}
      <div className="flex justify-center gap-4">
        <button onClick={() => setIntake(prev => Math.max(0, prev - 250))} className="flex items-center gap-2 px-4 py-2 bg-[#111] border border-[#222] rounded-lg hover:border-red-500/30 transition-all text-sm">
          <Minus size={14} /> Remove 250ml
        </button>
        <button onClick={() => setIntake(0)} className="flex items-center gap-2 px-4 py-2 bg-[#111] border border-[#222] rounded-lg hover:border-red-500/30 transition-all text-sm">
          <RotateCcw size={14} /> Reset
        </button>
      </div>
    </div>
  );
}
