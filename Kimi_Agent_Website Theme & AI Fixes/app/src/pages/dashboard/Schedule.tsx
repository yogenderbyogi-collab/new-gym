import { useState } from 'react';
import { CalendarDays, Plus, X, Check } from 'lucide-react';

interface ScheduleItem {
  id: number;
  title: string;
  time: string;
  duration: string;
  type: string;
  completed: boolean;
}

const initialSchedule: ScheduleItem[] = [
  { id: 1, title: 'Morning Cardio', time: '06:00 AM', duration: '30 min', type: 'Cardio', completed: true },
  { id: 2, title: 'Strength Training', time: '05:00 PM', duration: '45 min', type: 'Chest & Triceps', completed: false },
  { id: 3, title: 'Yoga Stretching', time: '08:00 PM', duration: '20 min', type: 'Flexibility', completed: false },
];

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function Schedule() {
  const [schedule, setSchedule] = useState(initialSchedule);
  const [activeDay, setActiveDay] = useState(0);
  const [showAdd, setShowAdd] = useState(false);
  const [newItem, setNewItem] = useState({ title: '', time: '', duration: '', type: '' });

  const toggleComplete = (id: number) => {
    setSchedule(prev => prev.map(s => s.id === id ? { ...s, completed: !s.completed } : s));
  };

  const addItem = () => {
    if (newItem.title && newItem.time) {
      setSchedule(prev => [...prev, { ...newItem, id: Date.now(), completed: false }]);
      setNewItem({ title: '', time: '', duration: '', type: '' });
      setShowAdd(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black mb-2">SCHEDULE</h1>
        <p className="text-gray-400">Plan and track your weekly workout schedule.</p>
      </div>

      {/* Day Selector */}
      <div className="flex gap-2">
        {days.map((day, i) => (
          <button
            key={day}
            onClick={() => setActiveDay(i)}
            className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${
              activeDay === i
                ? 'bg-red-500 text-white'
                : 'bg-[#111] border border-[#222] text-gray-400 hover:border-red-500/30'
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Schedule List */}
      <div className="bg-[#111] border border-[#222] rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <CalendarDays size={18} className="text-red-400" />
            {days[activeDay]}'s Schedule
          </h2>
          <button
            onClick={() => setShowAdd(true)}
            className="p-2 bg-red-500/10 rounded-lg hover:bg-red-500/20 transition-colors"
          >
            <Plus size={18} className="text-red-400" />
          </button>
        </div>

        <div className="space-y-3">
          {schedule.map((item) => (
            <div
              key={item.id}
              className={`flex items-center gap-4 p-4 rounded-xl transition-all ${
                item.completed ? 'bg-green-500/5 border border-green-500/20' : 'bg-[#0a0a0a] border border-[#1a1a1a]'
              }`}
            >
              <button
                onClick={() => toggleComplete(item.id)}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                  item.completed ? 'bg-green-500 text-white' : 'bg-[#1a1a1a] border border-[#333]'
                }`}
              >
                {item.completed && <Check size={14} />}
              </button>
              <div className="flex-1">
                <p className={`font-semibold ${item.completed ? 'line-through text-gray-500' : ''}`}>{item.title}</p>
                <p className="text-sm text-gray-500">{item.type}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-red-400">{item.time}</p>
                <p className="text-xs text-gray-500">{item.duration}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Modal */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#111] border border-[#222] rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Add Workout</h3>
              <button onClick={() => setShowAdd(false)} className="p-1 hover:bg-[#1a1a1a] rounded">
                <X size={18} />
              </button>
            </div>
            <div className="space-y-3">
              <input
                placeholder="Workout title"
                value={newItem.title}
                onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                className="w-full bg-[#0a0a0a] border border-[#222] rounded-lg py-3 px-4 text-white placeholder-gray-600 focus:outline-none focus:border-red-500"
              />
              <input
                placeholder="Time (e.g. 07:00 AM)"
                value={newItem.time}
                onChange={(e) => setNewItem({ ...newItem, time: e.target.value })}
                className="w-full bg-[#0a0a0a] border border-[#222] rounded-lg py-3 px-4 text-white placeholder-gray-600 focus:outline-none focus:border-red-500"
              />
              <input
                placeholder="Duration (e.g. 30 min)"
                value={newItem.duration}
                onChange={(e) => setNewItem({ ...newItem, duration: e.target.value })}
                className="w-full bg-[#0a0a0a] border border-[#222] rounded-lg py-3 px-4 text-white placeholder-gray-600 focus:outline-none focus:border-red-500"
              />
              <input
                placeholder="Type (e.g. Chest, Legs)"
                value={newItem.type}
                onChange={(e) => setNewItem({ ...newItem, type: e.target.value })}
                className="w-full bg-[#0a0a0a] border border-[#222] rounded-lg py-3 px-4 text-white placeholder-gray-600 focus:outline-none focus:border-red-500"
              />
              <button
                onClick={addItem}
                className="w-full py-3 gradient-btn rounded-lg font-bold text-white"
              >
                Add to Schedule
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
