import { Flame, Trophy, Calendar, TrendingUp } from 'lucide-react';

const weekDays = [
  { day: 'Mon', completed: true },
  { day: 'Tue', completed: true },
  { day: 'Wed', completed: true },
  { day: 'Thu', completed: true },
  { day: 'Fri', completed: true },
  { day: 'Sat', completed: true },
  { day: 'Sun', completed: false },
];

const milestones = [
  { days: 7, label: '1 Week', achieved: true },
  { days: 14, label: '2 Weeks', achieved: true },
  { days: 30, label: '1 Month', achieved: false },
  { days: 60, label: '2 Months', achieved: false },
  { days: 90, label: '3 Months', achieved: false },
  { days: 180, label: '6 Months', achieved: false },
  { days: 365, label: '1 Year', achieved: false },
];

export default function Streak() {
  const currentStreak = 7;
  const longestStreak = 14;
  const totalWorkouts = 156;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black mb-2">STREAK</h1>
        <p className="text-gray-400">Keep your workout streak alive and earn achievements.</p>
      </div>

      {/* Main Streak Display */}
      <div className="bg-gradient-to-br from-[#1a0a0a] to-[#0d0d0d] border border-[#222] rounded-2xl p-8 text-center">
        <div className="w-24 h-24 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4 pulse-glow">
          <Flame size={40} className="text-white" />
        </div>
        <h2 className="text-5xl font-black text-red-500 mb-2">{currentStreak}</h2>
        <p className="text-gray-400 text-lg">Day Streak</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-[#111] border border-[#222] rounded-xl p-5 text-center">
          <Trophy size={24} className="text-yellow-400 mx-auto mb-2" />
          <p className="text-2xl font-bold">{longestStreak}</p>
          <p className="text-xs text-gray-500">Best Streak</p>
        </div>
        <div className="bg-[#111] border border-[#222] rounded-xl p-5 text-center">
          <Calendar size={24} className="text-blue-400 mx-auto mb-2" />
          <p className="text-2xl font-bold">{totalWorkouts}</p>
          <p className="text-xs text-gray-500">Total Workouts</p>
        </div>
        <div className="bg-[#111] border border-[#222] rounded-xl p-5 text-center">
          <TrendingUp size={24} className="text-green-400 mx-auto mb-2" />
          <p className="text-2xl font-bold">92%</p>
          <p className="text-xs text-gray-500">Consistency</p>
        </div>
      </div>

      {/* This Week */}
      <div className="bg-[#111] border border-[#222] rounded-xl p-6">
        <h2 className="text-lg font-bold mb-4">This Week</h2>
        <div className="flex gap-3">
          {weekDays.map((d, i) => (
            <div key={i} className="flex-1 text-center">
              <div
                className={`w-full aspect-square rounded-xl flex items-center justify-center mb-2 transition-all ${
                  d.completed
                    ? 'bg-gradient-to-br from-orange-400 to-red-500'
                    : 'bg-[#0a0a0a] border border-[#222]'
                }`}
              >
                {d.completed && <Flame size={20} className="text-white" />}
              </div>
              <span className="text-xs text-gray-400">{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Milestones */}
      <div className="bg-[#111] border border-[#222] rounded-xl p-6">
        <h2 className="text-lg font-bold mb-4">Milestones</h2>
        <div className="space-y-3">
          {milestones.map((m, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                m.achieved ? 'bg-gradient-to-br from-orange-400 to-red-500' : 'bg-[#0a0a0a] border border-[#222]'
              }`}>
                {m.achieved && <Trophy size={16} className="text-white" />}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold">{m.label}</span>
                  <span className="text-sm text-gray-500">{m.days} days</span>
                </div>
                <div className="h-2 bg-[#0a0a0a] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      m.achieved ? 'bg-gradient-to-r from-orange-400 to-red-500' : 'bg-[#222]'
                    }`}
                    style={{ width: m.achieved ? '100%' : `${Math.min(100, (currentStreak / m.days) * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
