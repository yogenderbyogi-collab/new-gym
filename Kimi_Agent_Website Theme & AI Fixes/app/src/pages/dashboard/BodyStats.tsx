import { TrendingUp, Weight, Ruler, Activity, Target } from 'lucide-react';

const stats = [
  { label: 'Weight', value: '72.5', unit: 'kg', change: '-1.2', icon: Weight, color: 'text-blue-400', bg: 'bg-blue-500/10' },
  { label: 'Height', value: '175', unit: 'cm', change: '0', icon: Ruler, color: 'text-green-400', bg: 'bg-green-500/10' },
  { label: 'Body Fat', value: '18.2', unit: '%', change: '-0.8', icon: Activity, color: 'text-orange-400', bg: 'bg-orange-500/10' },
  { label: 'BMI', value: '23.7', unit: '', change: '-0.3', icon: Target, color: 'text-purple-400', bg: 'bg-purple-500/10' },
];

const history = [
  { date: 'Jun 9', weight: '72.5', bodyFat: '18.2' },
  { date: 'Jun 2', weight: '73.0', bodyFat: '18.5' },
  { date: 'May 26', weight: '73.4', bodyFat: '18.8' },
  { date: 'May 19', weight: '73.7', bodyFat: '19.0' },
  { date: 'May 12', weight: '74.1', bodyFat: '19.2' },
  { date: 'May 5', weight: '74.5', bodyFat: '19.5' },
];

export default function BodyStats() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black mb-2">BODY STATS</h1>
        <p className="text-gray-400">Track your body composition and progress over time.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-[#111] border border-[#222] rounded-xl p-5 hover:border-red-500/20 transition-all">
            <div className={`w-10 h-10 ${stat.bg} rounded-lg flex items-center justify-center mb-3`}>
              <stat.icon size={20} className={stat.color} />
            </div>
            <p className="text-gray-400 text-sm">{stat.label}</p>
            <p className="text-2xl font-bold mt-1">
              {stat.value}
              <span className="text-sm text-gray-500 font-normal ml-1">{stat.unit}</span>
            </p>
            <p className={`text-sm mt-1 ${stat.change.startsWith('-') ? 'text-green-400' : stat.change === '0' ? 'text-gray-500' : 'text-red-400'}`}>
              {stat.change.startsWith('-') ? '' : stat.change !== '0' ? '+' : ''}{stat.change} this week
            </p>
          </div>
        ))}
      </div>

      {/* Weight Progress */}
      <div className="bg-[#111] border border-[#222] rounded-xl p-6">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <TrendingUp size={18} className="text-red-400" />
          Weight Progress
        </h2>
        <div className="flex items-end gap-3 h-48">
          {history.map((h, i) => {
            const height = 100 - (parseFloat(h.weight) - 72) * 50;
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-xs text-gray-400">{h.weight}</span>
                <div
                  className="w-full bg-gradient-to-t from-red-500 to-red-400 rounded-t-lg transition-all hover:from-red-400 hover:to-red-300"
                  style={{ height: `${Math.max(20, height)}%` }}
                />
                <span className="text-xs text-gray-500">{h.date}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* History Table */}
      <div className="bg-[#111] border border-[#222] rounded-xl p-6">
        <h2 className="text-lg font-bold mb-4">Measurement History</h2>
        <div className="space-y-2">
          {history.map((h, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-[#0a0a0a] rounded-lg">
              <span className="text-sm">{h.date}</span>
              <span className="text-sm font-semibold">{h.weight} kg</span>
              <span className="text-sm text-gray-400">{h.bodyFat}% body fat</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
