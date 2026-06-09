import { useState } from 'react';
import { BrainCircuit, Clock, Flame, ChevronDown, Sparkles, RotateCcw } from 'lucide-react';

interface AIExercise {
  name: string;
  muscle: string;
  sets: number;
  reps: string;
  rest: string;
}

interface AIWorkoutPlan {
  title: string;
  duration: number;
  calories: number;
  intensity: string;
  exercises: AIExercise[];
}

const goals = ['Build Muscle', 'Lose Fat', 'Increase Strength', 'Improve Endurance', 'Maintain Fitness'];
const experiences = ['Beginner', 'Intermediate', 'Advanced'];
const durations = ['30', '45', '60', '90'];
const focusAreas = ['Full Body', 'Upper Body', 'Lower Body', 'Push', 'Pull', 'Legs', 'Chest', 'Back', 'Shoulders', 'Arms', 'Core'];

const exerciseDatabase: Record<string, AIExercise[]> = {
  'Build Muscle_Full Body': [
    { name: 'Barbell Squats', muscle: 'Legs', sets: 4, reps: '8-10', rest: '90s' },
    { name: 'Bench Press', muscle: 'Chest', sets: 4, reps: '8-10', rest: '90s' },
    { name: 'Bent Over Rows', muscle: 'Back', sets: 4, reps: '10-12', rest: '60s' },
    { name: 'Overhead Press', muscle: 'Shoulders', sets: 3, reps: '10-12', rest: '60s' },
    { name: 'Romanian Deadlifts', muscle: 'Hamstrings', sets: 3, reps: '10-12', rest: '60s' },
    { name: 'Pull-Ups', muscle: 'Back', sets: 3, reps: '8-12', rest: '60s' },
    { name: 'Lunges', muscle: 'Legs', sets: 3, reps: '12 each', rest: '45s' },
    { name: 'Plank', muscle: 'Core', sets: 3, reps: '60s', rest: '30s' },
  ],
  'Build Muscle_Upper Body': [
    { name: 'Incline Bench Press', muscle: 'Upper Chest', sets: 4, reps: '8-10', rest: '90s' },
    { name: 'Pull-Ups', muscle: 'Lats', sets: 4, reps: '8-12', rest: '60s' },
    { name: 'Overhead Press', muscle: 'Shoulders', sets: 4, reps: '8-10', rest: '90s' },
    { name: 'Cable Rows', muscle: 'Back', sets: 4, reps: '10-12', rest: '60s' },
    { name: 'Lateral Raises', muscle: 'Side Delts', sets: 4, reps: '15', rest: '45s' },
    { name: 'Barbell Curls', muscle: 'Biceps', sets: 4, reps: '10-12', rest: '45s' },
    { name: 'Skull Crushers', muscle: 'Triceps', sets: 3, reps: '12', rest: '45s' },
    { name: 'Face Pulls', muscle: 'Rear Delts', sets: 3, reps: '15', rest: '30s' },
  ],
  'Build Muscle_Lower Body': [
    { name: 'Barbell Squats', muscle: 'Quads', sets: 5, reps: '6-8', rest: '120s' },
    { name: 'Romanian Deadlifts', muscle: 'Hamstrings', sets: 4, reps: '8-10', rest: '90s' },
    { name: 'Leg Press', muscle: 'Quads', sets: 4, reps: '10-12', rest: '60s' },
    { name: 'Walking Lunges', muscle: 'Legs', sets: 3, reps: '12 each', rest: '60s' },
    { name: 'Leg Curls', muscle: 'Hamstrings', sets: 4, reps: '12-15', rest: '45s' },
    { name: 'Leg Extensions', muscle: 'Quads', sets: 4, reps: '15', rest: '45s' },
    { name: 'Calf Raises', muscle: 'Calves', sets: 5, reps: '15-20', rest: '30s' },
    { name: 'Hip Thrusts', muscle: 'Glutes', sets: 4, reps: '10-12', rest: '60s' },
  ],
  'Lose Fat_Full Body': [
    { name: 'Burpees', muscle: 'Full Body', sets: 4, reps: '15', rest: '45s' },
    { name: 'Mountain Climbers', muscle: 'Core', sets: 4, reps: '30s', rest: '30s' },
    { name: 'Kettlebell Swings', muscle: 'Posterior Chain', sets: 4, reps: '20', rest: '30s' },
    { name: 'Box Jumps', muscle: 'Legs', sets: 4, reps: '12', rest: '45s' },
    { name: 'Push Press', muscle: 'Full Body', sets: 4, reps: '10', rest: '45s' },
    { name: 'Battle Ropes', muscle: 'Upper Body', sets: 4, reps: '30s', rest: '30s' },
    { name: 'Goblet Squats', muscle: 'Legs', sets: 4, reps: '15', rest: '30s' },
    { name: 'Plank to Push-up', muscle: 'Core/Chest', sets: 3, reps: '12', rest: '30s' },
  ],
  'Increase Strength_Full Body': [
    { name: 'Deadlifts', muscle: 'Full Back', sets: 5, reps: '5', rest: '180s' },
    { name: 'Bench Press', muscle: 'Chest', sets: 5, reps: '5', rest: '180s' },
    { name: 'Squats', muscle: 'Legs', sets: 5, reps: '5', rest: '180s' },
    { name: 'Overhead Press', muscle: 'Shoulders', sets: 5, reps: '5', rest: '120s' },
    { name: 'Barbell Rows', muscle: 'Back', sets: 5, reps: '5', rest: '120s' },
    { name: 'Weighted Pull-ups', muscle: 'Back', sets: 4, reps: '5', rest: '120s' },
  ],
};

const defaultExercises: AIExercise[] = [
  { name: 'Push-ups', muscle: 'Chest', sets: 3, reps: '15', rest: '45s' },
  { name: 'Bodyweight Squats', muscle: 'Legs', sets: 3, reps: '20', rest: '45s' },
  { name: 'Plank', muscle: 'Core', sets: 3, reps: '45s', rest: '30s' },
  { name: 'Lunges', muscle: 'Legs', sets: 3, reps: '12 each', rest: '45s' },
  { name: 'Mountain Climbers', muscle: 'Core', sets: 3, reps: '30s', rest: '30s' },
];

function generateWorkout(goal: string, experience: string, duration: string, focusArea: string): AIWorkoutPlan {
  const key = `${goal}_${focusArea}`;
  let exercises = exerciseDatabase[key] || exerciseDatabase[`${goal}_Full Body`] || defaultExercises;

  // Adjust based on experience
  let adjustedExercises = exercises.map(ex => {
    let sets = ex.sets;
    let reps = ex.reps;

    if (experience === 'Beginner') {
      sets = Math.max(2, sets - 1);
      reps = reps.includes('-') ? reps.split('-')[0] : reps;
    } else if (experience === 'Advanced') {
      sets = sets + 1;
    }

    return { ...ex, sets, reps };
  });

  // Adjust based on duration
  const durationNum = parseInt(duration);
  if (durationNum <= 30) {
    adjustedExercises = adjustedExercises.slice(0, 5);
  } else if (durationNum <= 45) {
    adjustedExercises = adjustedExercises.slice(0, 6);
  }

  const intensity = goal === 'Build Muscle' ? 'High Intensity' :
    goal === 'Lose Fat' ? 'Circuit Training' :
    goal === 'Increase Strength' ? 'Maximum Effort' :
    goal === 'Improve Endurance' ? 'Moderate Intensity' : 'Balanced';

  const calories = durationNum * (goal === 'Lose Fat' ? 12 : goal === 'Build Muscle' ? 10 : 8);

  const title = `AI ${focusArea.split(' ').map(w => w[0].toUpperCase() + w.slice(1)).join(' ')} ${goal === 'Build Muscle' ? 'Builder' : goal === 'Lose Fat' ? 'Shred' : goal === 'Increase Strength' ? 'Strength' : 'Plan'}`;

  return {
    title: `AI ${title}`,
    duration: durationNum,
    calories,
    intensity,
    exercises: adjustedExercises,
  };
}

export default function AIWorkout() {
  const [goal, setGoal] = useState('Build Muscle');
  const [experience, setExperience] = useState('Intermediate');
  const [duration, setDuration] = useState('45');
  const [focusArea, setFocusArea] = useState('Full Body');
  const [generatedPlan, setGeneratedPlan] = useState<AIWorkoutPlan | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const plan = generateWorkout(goal, experience, duration, focusArea);
      setGeneratedPlan(plan);
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-black mb-2 flex items-center justify-center gap-3">
          <BrainCircuit size={32} className="text-red-500" />
          AI <span className="text-red-500">WORKOUT</span> GENERATOR
        </h1>
        <p className="text-gray-400">Let AI create a personalized workout plan tailored to your goals.</p>
      </div>

      {/* Generator Form */}
      <div className="bg-[#111] border border-[#222] rounded-2xl p-6 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* Goal */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 tracking-wider mb-2">GOAL</label>
            <div className="relative">
              <select
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full bg-[#0a0a0a] border border-[#222] rounded-lg py-3 pl-4 pr-10 text-white appearance-none focus:outline-none focus:border-red-500 transition-colors"
              >
                {goals.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
              <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
          </div>

          {/* Experience */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 tracking-wider mb-2">EXPERIENCE</label>
            <div className="relative">
              <select
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full bg-[#0a0a0a] border border-[#222] rounded-lg py-3 pl-4 pr-10 text-white appearance-none focus:outline-none focus:border-red-500 transition-colors"
              >
                {experiences.map(e => <option key={e} value={e}>{e}</option>)}
              </select>
              <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
          </div>

          {/* Duration */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 tracking-wider mb-2">DURATION (MIN)</label>
            <div className="relative">
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full bg-[#0a0a0a] border border-[#222] rounded-lg py-3 pl-4 pr-10 text-white appearance-none focus:outline-none focus:border-red-500 transition-colors"
              >
                {durations.map(d => <option key={d} value={d}>{d} min</option>)}
              </select>
              <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
          </div>

          {/* Focus Area */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 tracking-wider mb-2">FOCUS AREA</label>
            <div className="relative">
              <select
                value={focusArea}
                onChange={(e) => setFocusArea(e.target.value)}
                className="w-full bg-[#0a0a0a] border border-[#222] rounded-lg py-3 pl-4 pr-10 text-white appearance-none focus:outline-none focus:border-red-500 transition-colors"
              >
                {focusAreas.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
              <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full py-4 gradient-btn rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all duration-200 hover:shadow-lg hover:shadow-red-500/20 disabled:opacity-70"
        >
          {isGenerating ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              GENERATING...
            </>
          ) : (
            <>
              <Sparkles size={18} /> GENERATE AI WORKOUT
            </>
          )}
        </button>
      </div>

      {/* Generated Plan */}
      {generatedPlan && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Plan Header */}
          <div className="bg-gradient-to-r from-[#1a0a1a] to-[#0d0d0d] border border-[#222] rounded-2xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-2xl font-black mb-2">{generatedPlan.title}</h2>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <span className="flex items-center gap-1"><Clock size={14} /> {generatedPlan.duration} min</span>
                  <span className="flex items-center gap-1"><Flame size={14} /> {generatedPlan.calories} cal</span>
                  <span className="flex items-center gap-1"><Sparkles size={14} /> {generatedPlan.intensity}</span>
                </div>
              </div>
              <button
                onClick={handleGenerate}
                className="p-2 bg-[#1a1a1a] rounded-lg hover:bg-[#222] transition-colors"
                title="Regenerate"
              >
                <RotateCcw size={18} className="text-gray-400" />
              </button>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-[#0a0a0a] rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-red-400">{generatedPlan.exercises.length}</p>
                <p className="text-xs text-gray-500">EXERCISES</p>
              </div>
              <div className="bg-[#0a0a0a] rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-orange-400">{generatedPlan.calories}</p>
                <p className="text-xs text-gray-500">CALORIES</p>
              </div>
              <div className="bg-[#0a0a0a] rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-yellow-400">{generatedPlan.duration}</p>
                <p className="text-xs text-gray-500">MINUTES</p>
              </div>
            </div>
          </div>

          {/* Exercises List */}
          <div className="space-y-3">
            {generatedPlan.exercises.map((exercise, index) => (
              <div
                key={index}
                className="bg-[#111] border border-[#222] rounded-xl p-5 flex items-center gap-5 hover:border-red-500/20 transition-all"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-red-500/20 to-red-600/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-xl font-black text-red-400">{index + 1}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-lg">{exercise.name}</h3>
                  <p className="text-sm text-gray-500">{exercise.muscle}</p>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="text-center">
                    <p className="font-bold text-red-400">{exercise.sets}</p>
                    <p className="text-xs text-gray-500">SETS</p>
                  </div>
                  <div className="w-px h-8 bg-[#222]" />
                  <div className="text-center">
                    <p className="font-bold">{exercise.reps}</p>
                    <p className="text-xs text-gray-500">REPS</p>
                  </div>
                  <div className="w-px h-8 bg-[#222]" />
                  <div className="text-center">
                    <p className="font-bold text-gray-400">{exercise.rest}</p>
                    <p className="text-xs text-gray-500">REST</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
