import { useState } from 'react';
import { Dumbbell, Check, Play } from 'lucide-react';

interface Workout {
  id: number;
  name: string;
  muscle: string;
  category: string;
  sets: string;
  reps: string;
  level: string;
  equipment: string;
  target: string;
  instructions: string[];
  gifUrl: string;
  completed: boolean;
}

const categories = ['ALL', 'CHEST', 'BACK', 'SHOULDERS', 'LEGS', 'ARMS', 'ABS', 'CARDIO'];

const workoutsData: Workout[] = [
  {
    id: 1,
    name: 'Barbell Bench Press',
    muscle: 'Chest',
    category: 'CHEST',
    sets: '4',
    reps: '8-10',
    level: 'Intermediate',
    equipment: 'Barbell & Bench',
    target: 'Upper Chest',
    instructions: ['Keep feet flat on the floor', 'Lower bar to mid-chest', 'Keep shoulder blades squeezed', 'Press up in a straight line'],
    gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbGtxdHRiM2F5eHNuY3VyaWk5dWF3a2Z1a3V1dHFicm94NmZ2eGJzNSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/2tSnlhp6gG3Pm3Ic0o/giphy.gif',
    completed: false,
  },
  {
    id: 2,
    name: 'Incline Dumbbell Press',
    muscle: 'Chest',
    category: 'CHEST',
    sets: '3',
    reps: '10-12',
    level: 'Intermediate',
    equipment: 'Dumbbells & Incline Bench',
    target: 'Upper Chest',
    instructions: ['Set bench to 30-45 degrees', 'Press in an arc over upper chest', 'Control the negative', 'Squeeze at the top'],
    gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcDg2bnVqY3F3bnRzZ3Q0dHRjY3R5eWZ5a3F6eGZ5d3l6dGZ5eGZ5ZyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/3o7TKTDn976rzVgky4/giphy.gif',
    completed: false,
  },
  {
    id: 3,
    name: 'Dumbbell Chest Flyes',
    muscle: 'Chest',
    category: 'CHEST',
    sets: '3',
    reps: '12-15',
    level: 'Beginner',
    equipment: 'Dumbbells & Bench',
    target: 'Inner Chest',
    instructions: ['Slight bend in elbows', 'Open arms wide', 'Squeeze chest at the top', 'Go wide for full stretch'],
    gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExYjY0Z2Z1Y3F3Z3Q0dHRjY3R5eWZ5a3F6eGZ5d3l6dGZ5eGZ5ZyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/l3V0lsGtT3n2U5rG0/giphy.gif',
    completed: false,
  },
  {
    id: 4,
    name: 'Deadlift',
    muscle: 'Back',
    category: 'BACK',
    sets: '3',
    reps: '6-8',
    level: 'Advanced',
    equipment: 'Barbell',
    target: 'Full Back',
    instructions: ['Feet hip-width apart', 'Grip just outside legs', 'Keep back straight', 'Drive through heels'],
    gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdHRiM2F5eHNuY3VyaWk5dWF3a2Z1a3V1dHFicm94NmZ2eGJzNSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/26gssIytJDmWG9JAc/giphy.gif',
    completed: false,
  },
  {
    id: 5,
    name: 'Pull-Ups',
    muscle: 'Back',
    category: 'BACK',
    sets: '4',
    reps: '8-12',
    level: 'Intermediate',
    equipment: 'Pull-up Bar',
    target: 'Lats',
    instructions: ['Grip slightly wider than shoulders', 'Pull chin over bar', 'Control the descent', 'Full range of motion'],
    gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExa3F3Z3Q0dHRjY3R5eWZ5a3F6eGZ5d3l6dGZ5eGZ5ZyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/3o7TKTmjwCnP4J6vSM/giphy.gif',
    completed: false,
  },
  {
    id: 6,
    name: 'Barbell Squats',
    muscle: 'Legs',
    category: 'LEGS',
    sets: '4',
    reps: '8-10',
    level: 'Intermediate',
    equipment: 'Barbell & Rack',
    target: 'Quads & Glutes',
    instructions: ['Feet shoulder-width apart', 'Break at hips first', 'Go below parallel', 'Drive through mid-foot'],
    gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExeHNuY3VyaWk5dWF3a2Z1a3V1dHFicm94NmZ2eGJzNSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/l3V0lsGtT3n2U5rG0/giphy.gif',
    completed: false,
  },
  {
    id: 7,
    name: 'Leg Press',
    muscle: 'Legs',
    category: 'LEGS',
    sets: '4',
    reps: '10-12',
    level: 'Beginner',
    equipment: 'Leg Press Machine',
    target: 'Quads',
    instructions: ['Feet shoulder-width on platform', 'Lower until knees are 90 degrees', 'Do not lock out knees', 'Press through heels'],
    gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ3Q0dHRjY3R5eWZ5a3F6eGZ5d3l6dGZ5eGZ5ZyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/3o7TKSGQqY1fW8o7cm/giphy.gif',
    completed: false,
  },
  {
    id: 8,
    name: 'Overhead Press',
    muscle: 'Shoulders',
    category: 'SHOULDERS',
    sets: '4',
    reps: '8-10',
    level: 'Intermediate',
    equipment: 'Barbell',
    target: 'Front Delts',
    instructions: ['Grip just outside shoulders', 'Brace core tight', 'Press bar straight up', 'Do not arch back'],
    gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdWF3a2Z1a3V1dHFicm94NmZ2eGJzNSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/l3V0lsGtT3n2U5rG0/giphy.gif',
    completed: false,
  },
  {
    id: 9,
    name: 'Lateral Raises',
    muscle: 'Shoulders',
    category: 'SHOULDERS',
    sets: '4',
    reps: '12-15',
    level: 'Beginner',
    equipment: 'Dumbbells',
    target: 'Side Delts',
    instructions: ['Slight bend in elbows', 'Raise to shoulder height', 'Control the lowering', 'No swinging'],
    gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExa3V1dHFicm94NmZ2eGJzNSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/3o7TKTnG8mL5x9g1gY/giphy.gif',
    completed: false,
  },
  {
    id: 10,
    name: 'Bicep Curls',
    muscle: 'Arms',
    category: 'ARMS',
    sets: '4',
    reps: '10-12',
    level: 'Beginner',
    equipment: 'Dumbbells',
    target: 'Biceps',
    instructions: ['Elbows pinned to sides', 'Curl weight up', 'Squeeze at the top', 'Lower slowly'],
    gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExY3VyaWk5dWF3a2Z1a3V1dHFicm94NmZ2eGJzNSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/l3V0lsGtT3n2U5rG0/giphy.gif',
    completed: false,
  },
  {
    id: 11,
    name: 'Tricep Dips',
    muscle: 'Arms',
    category: 'ARMS',
    sets: '3',
    reps: '10-15',
    level: 'Beginner',
    equipment: 'Bench or Dip Station',
    target: 'Triceps',
    instructions: ['Hands shoulder-width apart', 'Lower until elbows are 90 degrees', 'Push back up', 'Keep body close to bench'],
    gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNmZ2eGJzNSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/3o7TKTnG8mL5x9g1gY/giphy.gif',
    completed: false,
  },
  {
    id: 12,
    name: 'Plank',
    muscle: 'Abs',
    category: 'ABS',
    sets: '3',
    reps: '60s',
    level: 'Beginner',
    equipment: 'None',
    target: 'Core',
    instructions: ['Elbows under shoulders', 'Body in straight line', 'Engage core', 'Breathe normally'],
    gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdHFicm94NmZ2eGJzNSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/3o7TKTmjwCnP4J6vSM/giphy.gif',
    completed: false,
  },
  {
    id: 13,
    name: 'Running',
    muscle: 'Cardio',
    category: 'CARDIO',
    sets: '1',
    reps: '30 min',
    level: 'Beginner',
    equipment: 'Treadmill or Track',
    target: 'Full Body',
    instructions: ['Start with warm-up walk', 'Maintain steady pace', 'Land on mid-foot', 'Keep arms relaxed'],
    gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExa2Z1a3V1dHFicm94NmZ2eGJzNSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/l3V0lsGtT3n2U5rG0/giphy.gif',
    completed: false,
  },
  {
    id: 14,
    name: 'Burpees',
    muscle: 'Cardio',
    category: 'CARDIO',
    sets: '4',
    reps: '15-20',
    level: 'Advanced',
    equipment: 'None',
    target: 'Full Body',
    instructions: ['Drop to squat', 'Jump feet back to plank', 'Do a push-up', 'Jump up explosively'],
    gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExa3V1dHFicm94NmZ2eGJzNSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/3o7TKSGQqY1fW8o7cm/giphy.gif',
    completed: false,
  },
  {
    id: 15,
    name: 'Crunches',
    muscle: 'Abs',
    category: 'ABS',
    sets: '4',
    reps: '20-25',
    level: 'Beginner',
    equipment: 'None',
    target: 'Upper Abs',
    instructions: ['Hands behind head', 'Lift shoulders off ground', 'Exhale on way up', 'Do not pull neck'],
    gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdHFicm94NmZ2eGJzNSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/3o7TKTnG8mL5x9g1gY/giphy.gif',
    completed: false,
  },
];

export default function Workouts() {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [workouts, setWorkouts] = useState(workoutsData);
  const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>(null);
  const [imgErrors, setImgErrors] = useState<Set<number>>(new Set());

  const filteredWorkouts = activeCategory === 'ALL'
    ? workouts
    : workouts.filter(w => w.category === activeCategory);

  const toggleComplete = (id: number) => {
    setWorkouts(prev => prev.map(w =>
      w.id === id ? { ...w, completed: !w.completed } : w
    ));
  };

  const handleImgError = (id: number) => {
    setImgErrors(prev => new Set(prev).add(id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black mb-2">
          MY <span className="text-red-500">WORKOUTS</span>
        </h1>
        <p className="text-gray-400">
          Select a muscle group to view targeted exercise variations with animated demonstrations.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-all duration-200 ${
              activeCategory === cat
                ? 'bg-red-500 text-white'
                : 'bg-[#111] border border-[#222] text-gray-400 hover:border-red-500/30 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Workout Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredWorkouts.map((workout) => (
          <div
            key={workout.id}
            className="bg-[#111] border border-[#222] rounded-xl overflow-hidden hover:border-red-500/30 transition-all duration-300 workout-card"
          >
            {/* GIF/Image Section */}
            <div className="relative h-48 bg-gradient-to-br from-[#1a0a0a] to-[#0d0d0d] overflow-hidden">
              <div className="absolute top-3 right-3 z-10">
                <span className="px-3 py-1 bg-black/60 backdrop-blur-sm rounded-full text-xs font-semibold text-red-400 border border-red-500/20">
                  ANIMATED
                </span>
              </div>
              {imgErrors.has(workout.id) ? (
                <div className="w-full h-full flex flex-col items-center justify-center">
                  <Dumbbell size={48} className="text-red-500/30 animate-dumbbell mb-2" />
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className="w-1 bg-red-500/20 rounded-full"
                        style={{
                          height: `${20 + Math.sin(i) * 15}px`,
                          animation: `barBounce 1s ease-in-out ${i * 0.1}s infinite alternate`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <img
                  src={workout.gifUrl}
                  alt={workout.name}
                  className="w-full h-full object-cover"
                  onError={() => handleImgError(workout.id)}
                  loading="lazy"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" />
              <button
                onClick={() => setSelectedWorkout(workout)}
                className="absolute bottom-3 right-3 w-10 h-10 bg-red-500/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-red-500 transition-colors z-10"
              >
                <Play size={16} className="text-white ml-0.5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-red-400 tracking-wider">{workout.muscle}</span>
                <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                  workout.level === 'Beginner' ? 'bg-green-500/10 text-green-400' :
                  workout.level === 'Intermediate' ? 'bg-yellow-500/10 text-yellow-400' :
                  'bg-red-500/10 text-red-400'
                }`}>
                  {workout.level}
                </span>
              </div>
              <h3 className="text-lg font-bold mb-1">{workout.name}</h3>
              <p className="text-sm text-gray-500 mb-3">{workout.equipment} • {workout.target}</p>

              <div className="flex items-center gap-4 mb-4">
                <span className="text-sm font-semibold">{workout.sets} sets</span>
                <span className="text-gray-600">|</span>
                <span className="text-sm font-semibold text-red-400">{workout.reps} reps</span>
              </div>

              <div className="space-y-1.5 mb-4">
                {workout.instructions.slice(0, 3).map((inst, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-gray-400">
                    <span className="text-red-500 mt-1">•</span>
                    <span>{inst}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => toggleComplete(workout.id)}
                className={`w-full py-2.5 rounded-lg text-sm font-bold transition-all duration-200 ${
                  workout.completed
                    ? 'bg-green-500/10 text-green-400 border border-green-500/30'
                    : 'bg-transparent border border-red-500/30 text-red-400 hover:bg-red-500/10'
                }`}
              >
                {workout.completed ? (
                  <span className="flex items-center justify-center gap-2">
                    <Check size={16} /> DONE TODAY
                  </span>
                ) : (
                  'MARK AS DONE'
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Workout Detail Modal */}
      {selectedWorkout && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedWorkout(null)}
        >
          <div
            className="bg-[#111] border border-[#222] rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            <div className="relative h-56 bg-gradient-to-br from-[#1a0a0a] to-[#0d0d0d]">
              {imgErrors.has(selectedWorkout.id) ? (
                <div className="w-full h-full flex items-center justify-center">
                  <Dumbbell size={64} className="text-red-500/30 animate-dumbbell" />
                </div>
              ) : (
                <img
                  src={selectedWorkout.gifUrl}
                  alt={selectedWorkout.name}
                  className="w-full h-full object-cover"
                  onError={() => handleImgError(selectedWorkout.id)}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" />
              <button
                onClick={() => setSelectedWorkout(null)}
                className="absolute top-4 right-4 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
              >
                <span className="text-lg">&times;</span>
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-red-400 tracking-wider">{selectedWorkout.muscle}</span>
                <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                  selectedWorkout.level === 'Beginner' ? 'bg-green-500/10 text-green-400' :
                  selectedWorkout.level === 'Intermediate' ? 'bg-yellow-500/10 text-yellow-400' :
                  'bg-red-500/10 text-red-400'
                }`}>
                  {selectedWorkout.level}
                </span>
              </div>
              <h2 className="text-2xl font-bold mb-2">{selectedWorkout.name}</h2>
              <p className="text-gray-400 mb-4">{selectedWorkout.equipment} • {selectedWorkout.target}</p>

              <div className="flex items-center gap-6 mb-6 p-4 bg-[#0a0a0a] rounded-xl">
                <div className="text-center">
                  <p className="text-2xl font-bold text-red-400">{selectedWorkout.sets}</p>
                  <p className="text-xs text-gray-500">SETS</p>
                </div>
                <div className="w-px h-10 bg-[#222]" />
                <div className="text-center">
                  <p className="text-2xl font-bold text-red-400">{selectedWorkout.reps}</p>
                  <p className="text-xs text-gray-500">REPS</p>
                </div>
                <div className="w-px h-10 bg-[#222]" />
                <div className="text-center">
                  <p className="text-2xl font-bold text-red-400">{selectedWorkout.level[0]}</p>
                  <p className="text-xs text-gray-500">LEVEL</p>
                </div>
              </div>

              <h3 className="font-bold mb-3">Instructions</h3>
              <div className="space-y-3">
                {selectedWorkout.instructions.map((inst, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-[#0a0a0a] rounded-lg">
                    <span className="w-6 h-6 bg-red-500/10 rounded-full flex items-center justify-center text-xs font-bold text-red-400 flex-shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-gray-300">{inst}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => {
                  toggleComplete(selectedWorkout.id);
                  setSelectedWorkout(null);
                }}
                className={`w-full mt-6 py-3 rounded-lg font-bold transition-all duration-200 ${
                  selectedWorkout.completed
                    ? 'bg-green-500/10 text-green-400 border border-green-500/30'
                    : 'gradient-btn text-white'
                }`}
              >
                {selectedWorkout.completed ? 'COMPLETED' : 'MARK AS DONE'}
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes barBounce {
          from { height: 15px; }
          to { height: 35px; }
        }
      `}</style>
    </div>
  );
}
