import { useState } from 'react';
import { Flame, Droplets, Wheat as WheatIcon, Beef, ChevronDown, Sparkles, Coffee, Sun, Moon, Cookie, Check } from 'lucide-react';

interface Meal {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  time: string;
  items: string[];
}

interface DailyPlan {
  day: string;
  meals: Meal[];
  totals: { calories: number; protein: number; carbs: number; fat: number };
}

interface GeneratedPlan {
  dailyPlans: DailyPlan[];
}

const mealDatabase: Record<string, Record<string, string[][]>> = {
  'Non-Vegetarian': {
    'Indian': [
      ['Oatmeal with milk, banana, and almonds', '3 egg whites + 1 whole egg omelette', 'Green tea'],
      ['Grilled chicken breast (150g)', 'Brown rice (1 cup)', 'Mixed vegetable curry', 'Dal (1 bowl)'],
      ['Greek yogurt with honey and walnuts', 'Protein shake (1 scoop)'],
      ['Fish curry (salmon/tilapia, 150g)', '2 chapatis', 'Cucumber raita', 'Green salad'],
    ],
    'Continental': [
      ['Scrambled eggs with spinach', 'Whole grain toast', 'Orange juice', 'Black coffee'],
      ['Grilled chicken Caesar salad', 'Whole wheat bread', 'Olive oil dressing'],
      ['Apple slices with peanut butter', 'Protein bar'],
      ['Grilled steak (150g)', 'Mashed potatoes', 'Steamed broccoli', 'Garden salad'],
    ],
    'Mediterranean': [
      ['Greek yogurt with berries and honey', 'Whole grain toast with avocado', 'Herbal tea'],
      ['Grilled chicken souvlaki', 'Quinoa tabbouleh', 'Hummus', 'Pita bread'],
      ['Mixed nuts (almonds, walnuts)', 'Fresh fruit (orange/grapes)'],
      ['Grilled fish with lemon and herbs', 'Roasted vegetables', 'Brown rice', 'Greek salad'],
    ],
  },
  'Vegetarian': {
    'Indian': [
      ['Poha with peanuts and vegetables', 'Milk (1 glass)', 'Banana', 'Soaked almonds (6-8)'],
      ['Paneer tikka (150g)', 'Brown rice (1 cup)', 'Dal makhani (1 bowl)', 'Mixed vegetables', '2 chapatis'],
      ['Sprouts chaat', 'Buttermilk (1 glass)', 'Roasted makhana'],
      ['Palak paneer (1 bowl)', '2 chapatis', 'Cucumber salad', 'Dal (1 bowl)'],
    ],
    'Continental': [
      ['Overnight oats with chia seeds and berries', 'Whole grain toast with almond butter', 'Green tea'],
      ['Caprese salad with mozzarella', 'Minestrone soup', 'Whole wheat bread'],
      ['Hummus with carrot and celery sticks', 'Mixed nuts', 'Herbal tea'],
      ['Mushroom risotto', 'Grilled vegetables', 'Caesar salad', 'Garlic bread'],
    ],
    'Mediterranean': [
      ['Greek yogurt parfait with granola', 'Whole grain toast with avocado', 'Fresh orange juice'],
      ['Falafel wrap with tahini', 'Greek salad', 'Hummus with pita'],
      ['Olives and feta cheese', 'Whole grain crackers', 'Lemon water'],
      ['Stuffed bell peppers with quinoa', 'Grilled zucchini', 'Tabbouleh salad', 'Pita bread'],
    ],
  },
  'Vegan': {
    'Indian': [
      ['Poha with vegetables and peanuts', 'Soy milk (1 glass)', 'Seasonal fruits', 'Walnuts (4-5)'],
      ['Rajma curry (1 bowl)', 'Brown rice (1 cup)', 'Baingan bharta', 'Mixed salad', '2 chapatis'],
      ['Roasted chickpeas', 'Coconut water', 'Fruit chaat'],
      ['Dal tadka (1 bowl)', '2 chapatis', 'Cabbage sabzi', 'Cucumber raita (soy yogurt)'],
    ],
    'Continental': [
      ['Smoothie bowl (banana, berries, spinach)', 'Whole grain toast with avocado', 'Black coffee'],
      ['Lentil soup', 'Quinoa salad with roasted vegetables', 'Whole wheat bread'],
      ['Rice cakes with almond butter', 'Apple slices', 'Herbal tea'],
      ['Chickpea curry', 'Brown rice', 'Steamed kale', 'Mixed green salad'],
    ],
    'Mediterranean': [
      ['Chia pudding with fruits', 'Whole grain toast with tahini', 'Fresh juice'],
      ['Falafel plate', 'Hummus', 'Tabbouleh', 'Pita bread'],
      ['Mixed olives', 'Fresh vegetables', 'Lemon water'],
      ['Stuffed grape leaves', 'Grilled eggplant', 'Couscous salad', 'Pita bread'],
    ],
  },
};

const mealNames = ['Breakfast', 'Lunch', 'Snacks', 'Dinner'];
const mealIcons = [Coffee, Sun, Cookie, Moon];

function generateMealPlan(
  age: string,
  gender: string,
  height: string,
  weight: string,
  activityLevel: string,
  fitnessGoal: string,
  dietType: string,
  cuisine: string
): GeneratedPlan {
  const numAge = parseInt(age) || 25;
  const numHeight = parseInt(height) || 170;
  const numWeight = parseInt(weight) || 70;

  // Calculate BMR using Mifflin-St Jeor
  let bmr = (10 * numWeight) + (6.25 * numHeight) - (5 * numAge);
  bmr += gender === 'Female' ? -161 : 5;

  // Activity multiplier
  const multipliers: Record<string, number> = {
    'Sedentary (office job)': 1.2,
    'Lightly Active (1-2 days/week)': 1.375,
    'Moderately Active (3-5 days/week)': 1.55,
    'Very Active (6-7 days/week)': 1.725,
    'Super Active (twice/day)': 1.9,
  };
  const tdee = Math.round(bmr * (multipliers[activityLevel] || 1.55));

  // Adjust for goal
  let targetCalories = tdee;
  if (fitnessGoal === 'Weight Loss') targetCalories -= 500;
  else if (fitnessGoal === 'Muscle Gain') targetCalories += 300;

  // Get meal items
  const dietKey = dietType as keyof typeof mealDatabase;
  const cuisineKey = cuisine as keyof (typeof mealDatabase)[typeof dietKey];
  const meals = mealDatabase[dietKey]?.[cuisineKey] || mealDatabase['Non-Vegetarian']['Indian'];

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const dailyPlans: DailyPlan[] = days.map(day => {
    const dayMeals: Meal[] = mealNames.map((name, i) => {
      const items = meals[i] || [];
      const baseCal = Math.round(targetCalories / 4);
      return {
        name,
        calories: baseCal + Math.round((Math.sin(i * 2) * 50)),
        protein: Math.round(baseCal * 0.3 / 4),
        carbs: Math.round(baseCal * 0.4 / 4),
        fat: Math.round(baseCal * 0.3 / 9),
        time: ['8:00 AM', '1:00 PM', '4:00 PM', '8:00 PM'][i],
        items,
      };
    });

    return {
      day,
      meals: dayMeals,
      totals: {
        calories: dayMeals.reduce((s, m) => s + m.calories, 0),
        protein: dayMeals.reduce((s, m) => s + m.protein, 0),
        carbs: dayMeals.reduce((s, m) => s + m.carbs, 0),
        fat: dayMeals.reduce((s, m) => s + m.fat, 0),
      },
    };
  });

  return { dailyPlans };
}

export default function Nutrition() {
  const [formData, setFormData] = useState({
    age: '',
    gender: 'Male',
    height: '',
    weight: '',
    activityLevel: 'Moderately Active (3-5 days/week)',
    fitnessGoal: 'Maintenance',
    dietType: 'Non-Vegetarian',
    cuisinePreference: 'Indian',
  });
  const [generatedPlan, setGeneratedPlan] = useState<GeneratedPlan | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeDay, setActiveDay] = useState(0);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const plan = generateMealPlan(
        formData.age,
        formData.gender,
        formData.height,
        formData.weight,
        formData.activityLevel,
        formData.fitnessGoal,
        formData.dietType,
        formData.cuisinePreference
      );
      setGeneratedPlan(plan);
      setIsGenerating(false);
      setActiveDay(0);
    }, 1500);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black mb-2">
          MY <span className="text-red-500">NUTRITION</span> PLAN
        </h1>
        <p className="text-gray-400">Get a personalized meal plan calculated for your body.</p>
      </div>

      {/* AI Generator Form */}
      <div className="bg-[#111] border border-[#222] rounded-2xl p-6">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Sparkles size={20} className="text-yellow-400" />
          CALCULATE YOUR PLAN
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <div>
            <label className="block text-xs font-semibold text-gray-400 tracking-wider mb-2">AGE</label>
            <input
              type="number"
              placeholder="e.g. 20"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              className="w-full bg-[#0a0a0a] border border-[#222] rounded-lg py-3 px-4 text-white placeholder-gray-600 focus:outline-none focus:border-red-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 tracking-wider mb-2">GENDER</label>
            <div className="relative">
              <select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                className="w-full bg-[#0a0a0a] border border-[#222] rounded-lg py-3 pl-4 pr-10 text-white appearance-none focus:outline-none focus:border-red-500"
              >
                <option>Male</option>
                <option>Female</option>
              </select>
              <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 tracking-wider mb-2">HEIGHT (CM)</label>
            <input
              type="number"
              placeholder="e.g. 165"
              value={formData.height}
              onChange={(e) => setFormData({ ...formData, height: e.target.value })}
              className="w-full bg-[#0a0a0a] border border-[#222] rounded-lg py-3 px-4 text-white placeholder-gray-600 focus:outline-none focus:border-red-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 tracking-wider mb-2">WEIGHT (KG)</label>
            <input
              type="number"
              placeholder="e.g. 52"
              value={formData.weight}
              onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
              className="w-full bg-[#0a0a0a] border border-[#222] rounded-lg py-3 px-4 text-white placeholder-gray-600 focus:outline-none focus:border-red-500 transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div>
            <label className="block text-xs font-semibold text-gray-400 tracking-wider mb-2">ACTIVITY LEVEL</label>
            <div className="relative">
              <select
                value={formData.activityLevel}
                onChange={(e) => setFormData({ ...formData, activityLevel: e.target.value })}
                className="w-full bg-[#0a0a0a] border border-[#222] rounded-lg py-3 pl-4 pr-10 text-white appearance-none focus:outline-none focus:border-red-500"
              >
                <option>Sedentary (office job)</option>
                <option>Lightly Active (1-2 days/week)</option>
                <option>Moderately Active (3-5 days/week)</option>
                <option>Very Active (6-7 days/week)</option>
                <option>Super Active (twice/day)</option>
              </select>
              <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 tracking-wider mb-2">FITNESS GOAL</label>
            <div className="relative">
              <select
                value={formData.fitnessGoal}
                onChange={(e) => setFormData({ ...formData, fitnessGoal: e.target.value })}
                className="w-full bg-[#0a0a0a] border border-[#222] rounded-lg py-3 pl-4 pr-10 text-white appearance-none focus:outline-none focus:border-red-500"
              >
                <option>Weight Loss</option>
                <option>Maintenance</option>
                <option>Muscle Gain</option>
              </select>
              <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 tracking-wider mb-2">DIET TYPE</label>
            <div className="relative">
              <select
                value={formData.dietType}
                onChange={(e) => setFormData({ ...formData, dietType: e.target.value })}
                className="w-full bg-[#0a0a0a] border border-[#222] rounded-lg py-3 pl-4 pr-10 text-white appearance-none focus:outline-none focus:border-red-500"
              >
                <option>Non-Vegetarian</option>
                <option>Vegetarian</option>
                <option>Vegan</option>
              </select>
              <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 tracking-wider mb-2">CUISINE PREFERENCE</label>
            <div className="relative">
              <select
                value={formData.cuisinePreference}
                onChange={(e) => setFormData({ ...formData, cuisinePreference: e.target.value })}
                className="w-full bg-[#0a0a0a] border border-[#222] rounded-lg py-3 pl-4 pr-10 text-white appearance-none focus:outline-none focus:border-red-500"
              >
                <option>Indian</option>
                <option>Continental</option>
                <option>Mediterranean</option>
              </select>
              <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full py-4 gradient-btn rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-70"
        >
          {isGenerating ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              GENERATING PLAN...
            </>
          ) : (
            <>
              <Sparkles size={18} /> GENERATE MY NUTRITION PLAN
            </>
          )}
        </button>
      </div>

      {/* Generated Plan */}
      {generatedPlan && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Day Selector */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {generatedPlan.dailyPlans.map((plan, i) => (
              <button
                key={plan.day}
                onClick={() => setActiveDay(i)}
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${
                  activeDay === i
                    ? 'bg-red-500 text-white'
                    : 'bg-[#111] border border-[#222] text-gray-400 hover:border-red-500/30'
                }`}
              >
                {plan.day}
              </button>
            ))}
          </div>

          {/* Daily Totals */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-[#111] border border-[#222] rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Flame size={16} className="text-orange-400" />
                <span className="text-sm text-gray-400">Calories</span>
              </div>
              <p className="text-2xl font-bold">{generatedPlan.dailyPlans[activeDay].totals.calories}</p>
              <p className="text-xs text-gray-500">kcal</p>
            </div>
            <div className="bg-[#111] border border-[#222] rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Beef size={16} className="text-red-400" />
                <span className="text-sm text-gray-400">Protein</span>
              </div>
              <p className="text-2xl font-bold">{generatedPlan.dailyPlans[activeDay].totals.protein}g</p>
              <p className="text-xs text-gray-500">daily target</p>
            </div>
            <div className="bg-[#111] border border-[#222] rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <WheatIcon size={16} className="text-yellow-400" />
                <span className="text-sm text-gray-400">Carbs</span>
              </div>
              <p className="text-2xl font-bold">{generatedPlan.dailyPlans[activeDay].totals.carbs}g</p>
              <p className="text-xs text-gray-500">daily target</p>
            </div>
            <div className="bg-[#111] border border-[#222] rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Droplets size={16} className="text-blue-400" />
                <span className="text-sm text-gray-400">Fats</span>
              </div>
              <p className="text-2xl font-bold">{generatedPlan.dailyPlans[activeDay].totals.fat}g</p>
              <p className="text-xs text-gray-500">daily target</p>
            </div>
          </div>

          {/* Meals */}
          <div className="space-y-4">
            {generatedPlan.dailyPlans[activeDay].meals.map((meal, i) => {
              const Icon = mealIcons[i];
              const colors = ['text-orange-400', 'text-yellow-400', 'text-amber-400', 'text-indigo-400'];
              const bgColors = ['bg-orange-500/10', 'bg-yellow-500/10', 'bg-amber-500/10', 'bg-indigo-500/10'];

              return (
                <div key={meal.name} className="bg-[#111] border border-[#222] rounded-xl p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 ${bgColors[i]} rounded-lg flex items-center justify-center`}>
                        <Icon size={20} className={colors[i]} />
                      </div>
                      <div>
                        <h3 className="font-bold">{meal.name}</h3>
                        <p className="text-sm text-gray-500">{meal.time}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-red-400">{meal.calories} kcal</p>
                      <p className="text-xs text-gray-500">P:{meal.protein}g C:{meal.carbs}g F:{meal.fat}g</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {meal.items.map((item, j) => (
                      <div key={j} className="flex items-center gap-2 text-sm text-gray-300">
                        <Check size={14} className="text-green-400 flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Current Nutrition Stats (shown when no plan generated) */}
      {!generatedPlan && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#111] border border-[#222] rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Flame size={18} className="text-orange-400" />
              <span className="text-sm text-gray-400">Calories</span>
            </div>
            <p className="text-2xl font-bold">1,530</p>
            <div className="mt-2 h-1.5 bg-[#222] rounded-full overflow-hidden">
              <div className="h-full w-[61%] bg-gradient-to-r from-orange-400 to-red-400 rounded-full" />
            </div>
            <p className="text-xs text-gray-500 mt-1">/ 2,500 kcal</p>
          </div>
          <div className="bg-[#111] border border-[#222] rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Beef size={18} className="text-red-400" />
              <span className="text-sm text-gray-400">Protein</span>
            </div>
            <p className="text-2xl font-bold">122g</p>
            <div className="mt-2 h-1.5 bg-[#222] rounded-full overflow-hidden">
              <div className="h-full w-[76%] bg-gradient-to-r from-red-400 to-red-500 rounded-full" />
            </div>
            <p className="text-xs text-gray-500 mt-1">/ 160g</p>
          </div>
          <div className="bg-[#111] border border-[#222] rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <WheatIcon size={18} className="text-yellow-400" />
              <span className="text-sm text-gray-400">Carbs</span>
            </div>
            <p className="text-2xl font-bold">196g</p>
            <div className="mt-2 h-1.5 bg-[#222] rounded-full overflow-hidden">
              <div className="h-full w-[70%] bg-gradient-to-r from-yellow-400 to-amber-400 rounded-full" />
            </div>
            <p className="text-xs text-gray-500 mt-1">/ 280g</p>
          </div>
          <div className="bg-[#111] border border-[#222] rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Droplets size={18} className="text-blue-400" />
              <span className="text-sm text-gray-400">Fats</span>
            </div>
            <p className="text-2xl font-bold">51g</p>
            <div className="mt-2 h-1.5 bg-[#222] rounded-full overflow-hidden">
              <div className="h-full w-[68%] bg-gradient-to-r from-blue-400 to-blue-500 rounded-full" />
            </div>
            <p className="text-xs text-gray-500 mt-1">/ 75g</p>
          </div>
        </div>
      )}
    </div>
  );
}
