import { useNavigate } from 'react-router';
import {
  Flame,
  Dumbbell,
  Apple,
  Droplets,
  TrendingUp,
  CalendarDays,
  ArrowRight,
  BrainCircuit,
  Users,
} from 'lucide-react';

const quickActions = [
  { icon: Dumbbell, label: 'My Workouts', path: '/dashboard/workouts', color: 'from-red-500 to-red-600' },
  { icon: Apple, label: 'Nutrition', path: '/dashboard/nutrition', color: 'from-green-500 to-green-600' },
  { icon: Droplets, label: 'Water', path: '/dashboard/water', color: 'from-blue-500 to-blue-600' },
  { icon: TrendingUp, label: 'Body Stats', path: '/dashboard/body-stats', color: 'from-purple-500 to-purple-600' },
];

const recentWorkouts = [
  { name: 'Barbell Bench Press', muscle: 'Chest', sets: '4 x 8 reps', date: 'Today' },
  { name: 'Deadlift', muscle: 'Back', sets: '3 x 6 reps', date: 'Yesterday' },
  { name: 'Squats', muscle: 'Legs', sets: '4 x 10 reps', date: '2 days ago' },
];

export default function DashboardHome() {
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black mb-2">DASHBOARD</h1>
        <p className="text-gray-400">Welcome back! Here&apos;s your fitness overview.</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#111] border border-[#222] rounded-xl p-5 hover:border-red-500/30 transition-all">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-red-500/10 rounded-lg flex items-center justify-center">
              <Flame size={20} className="text-red-400" />
            </div>
            <span className="text-sm text-gray-400">Calories Burned</span>
          </div>
          <p className="text-2xl font-bold">1,240 <span className="text-sm text-gray-500 font-normal">kcal</span></p>
        </div>
        <div className="bg-[#111] border border-[#222] rounded-xl p-5 hover:border-red-500/30 transition-all">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
              <Dumbbell size={20} className="text-blue-400" />
            </div>
            <span className="text-sm text-gray-400">Workouts</span>
          </div>
          <p className="text-2xl font-bold">12 <span className="text-sm text-gray-500 font-normal">this week</span></p>
        </div>
        <div className="bg-[#111] border border-[#222] rounded-xl p-5 hover:border-red-500/30 transition-all">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center">
              <Apple size={20} className="text-green-400" />
            </div>
            <span className="text-sm text-gray-400">Protein</span>
          </div>
          <p className="text-2xl font-bold">142 <span className="text-sm text-gray-500 font-normal">/ 180g</span></p>
        </div>
        <div className="bg-[#111] border border-[#222] rounded-xl p-5 hover:border-red-500/30 transition-all">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center">
              <TrendingUp size={20} className="text-purple-400" />
            </div>
            <span className="text-sm text-gray-400">Current Streak</span>
          </div>
          <p className="text-2xl font-bold">7 <span className="text-sm text-gray-500 font-normal">days</span></p>
        </div>
      </div>

      {/* AI Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          onClick={() => navigate('/dashboard/ai-workout')}
          className="bg-gradient-to-r from-[#1a0a1a] to-[#150a15] border border-red-500/20 rounded-xl p-6 text-left hover:border-red-500/40 transition-all group"
        >
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-red-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <BrainCircuit size={22} className="text-white" />
          </div>
          <h3 className="font-bold text-lg mb-1">AI Workout Generator</h3>
          <p className="text-sm text-gray-400 mb-3">Generate personalized workouts with AI</p>
          <span className="text-sm text-red-400 flex items-center gap-1">
            Try Now <ArrowRight size={14} />
          </span>
        </button>
        <button
          onClick={() => navigate('/dashboard/trainer')}
          className="bg-gradient-to-r from-[#0a0a1a] to-[#0a0d15] border border-blue-500/20 rounded-xl p-6 text-left hover:border-blue-500/40 transition-all group"
        >
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Users size={22} className="text-white" />
          </div>
          <h3 className="font-bold text-lg mb-1">Personal Trainer</h3>
          <p className="text-sm text-gray-400 mb-3">Book certified personal trainers</p>
          <span className="text-sm text-blue-400 flex items-center gap-1">
            Book Now <ArrowRight size={14} />
          </span>
        </button>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <button
              key={action.label}
              onClick={() => navigate(action.path)}
              className="bg-[#111] border border-[#222] rounded-xl p-5 text-left hover:border-red-500/30 transition-all duration-300 group"
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${action.color} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                <action.icon size={22} className="text-white" />
              </div>
              <p className="font-semibold">{action.label}</p>
              <p className="text-sm text-gray-500 mt-1">Track & manage</p>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Workouts */}
      <div className="bg-[#111] border border-[#222] rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Recent Workouts</h2>
          <button
            onClick={() => navigate('/dashboard/workouts')}
            className="text-sm text-red-400 hover:text-red-300 flex items-center gap-1 transition-colors"
          >
            View All <ArrowRight size={14} />
          </button>
        </div>
        <div className="space-y-3">
          {recentWorkouts.map((workout, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-4 bg-[#0a0a0a] rounded-lg hover:bg-[#161616] transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-red-500/10 rounded-lg flex items-center justify-center">
                  <Dumbbell size={18} className="text-red-400" />
                </div>
                <div>
                  <p className="font-semibold">{workout.name}</p>
                  <p className="text-sm text-gray-500">{workout.muscle} • {workout.sets}</p>
                </div>
              </div>
              <span className="text-sm text-gray-500">{workout.date}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Today's Schedule */}
      <div className="bg-[#111] border border-[#222] rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <CalendarDays size={18} className="text-red-400" />
            Today&apos;s Schedule
          </h2>
          <button
            onClick={() => navigate('/dashboard/schedule')}
            className="text-sm text-red-400 hover:text-red-300 flex items-center gap-1 transition-colors"
          >
            View All <ArrowRight size={14} />
          </button>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-4 p-4 bg-[#0a0a0a] rounded-lg">
            <div className="text-center min-w-[60px]">
              <p className="text-red-400 font-bold">06:00</p>
              <p className="text-xs text-gray-500">AM</p>
            </div>
            <div className="h-8 w-px bg-[#222]" />
            <div>
              <p className="font-semibold">Morning Cardio</p>
              <p className="text-sm text-gray-500">Treadmill • 30 min</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-[#0a0a0a] rounded-lg">
            <div className="text-center min-w-[60px]">
              <p className="text-red-400 font-bold">05:00</p>
              <p className="text-xs text-gray-500">PM</p>
            </div>
            <div className="h-8 w-px bg-[#222]" />
            <div>
              <p className="font-semibold">Strength Training</p>
              <p className="text-sm text-gray-500">Chest & Triceps • 45 min</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
