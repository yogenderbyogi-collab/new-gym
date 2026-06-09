import { useState } from 'react';
import { Calculator, Dumbbell, Info } from 'lucide-react';

interface OneRMResult {
  percentage: number;
  reps: number;
  weight: number;
}

export default function OneRM() {
  const [weight, setWeight] = useState('');
  const [reps, setReps] = useState('');
  const [results, setResults] = useState<OneRMResult[] | null>(null);
  const [formula, setFormula] = useState('Epley');

  const calculate = () => {
    const w = parseFloat(weight);
    const r = parseInt(reps);
    if (!w || !r || r < 1) return;

    let oneRM: number;
    if (formula === 'Epley') {
      oneRM = w * (1 + r / 30);
    } else if (formula === 'Brzycki') {
      oneRM = w / (1.0278 - 0.0278 * r);
    } else {
      oneRM = w * (1 + r / 30); // Lombardi
    }

    const percentages = [100, 95, 90, 85, 80, 75, 70, 65, 60, 50];
    const repRanges = [1, 2, 4, 6, 8, 10, 12, 15, 18, 25];

    setResults(percentages.map((pct, i) => ({
      percentage: pct,
      reps: repRanges[i],
      weight: Math.round(oneRM * pct / 100),
    })));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black mb-2">1RM CALCULATOR</h1>
        <p className="text-gray-400">Estimate your one-rep max based on your lifting data.</p>
      </div>

      {/* Input Form */}
      <div className="bg-[#111] border border-[#222] rounded-xl p-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-xs font-semibold text-gray-400 tracking-wider mb-2">WEIGHT LIFTED (KG)</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="e.g. 80"
              className="w-full bg-[#0a0a0a] border border-[#222] rounded-lg py-3 px-4 text-white placeholder-gray-600 focus:outline-none focus:border-red-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 tracking-wider mb-2">REPS PERFORMED</label>
            <input
              type="number"
              value={reps}
              onChange={(e) => setReps(e.target.value)}
              placeholder="e.g. 5"
              className="w-full bg-[#0a0a0a] border border-[#222] rounded-lg py-3 px-4 text-white placeholder-gray-600 focus:outline-none focus:border-red-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 tracking-wider mb-2">FORMULA</label>
            <select
              value={formula}
              onChange={(e) => setFormula(e.target.value)}
              className="w-full bg-[#0a0a0a] border border-[#222] rounded-lg py-3 px-4 text-white focus:outline-none focus:border-red-500"
            >
              <option>Epley</option>
              <option>Brzycki</option>
              <option>Lombardi</option>
            </select>
          </div>
        </div>
        <button
          onClick={calculate}
          className="w-full py-3 gradient-btn rounded-lg font-bold text-white flex items-center justify-center gap-2"
        >
          <Calculator size={18} /> CALCULATE 1RM
        </button>
      </div>

      {/* Results */}
      {results && (
        <div className="bg-[#111] border border-[#222] rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Dumbbell size={18} className="text-red-400" />
            <h2 className="text-lg font-bold">Results ({formula} Formula)</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {results.map((r, i) => (
              <div
                key={i}
                className={`p-4 rounded-xl text-center ${
                  i === 0 ? 'bg-gradient-to-br from-red-500 to-red-600' : 'bg-[#0a0a0a] border border-[#222]'
                }`}
              >
                <p className={`text-2xl font-bold ${i === 0 ? 'text-white' : 'text-red-400'}`}>{r.weight}</p>
                <p className={`text-xs ${i === 0 ? 'text-white/80' : 'text-gray-500'}`}>kg</p>
                <p className={`text-sm mt-1 ${i === 0 ? 'text-white/90' : 'text-gray-400'}`}>{r.percentage}%</p>
                <p className={`text-xs ${i === 0 ? 'text-white/70' : 'text-gray-500'}`}>~{r.reps} reps</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Info */}
      <div className="bg-[#111] border border-[#222] rounded-xl p-5 flex items-start gap-3">
        <Info size={18} className="text-blue-400 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm text-gray-400">
            These are estimates. Your actual 1RM may vary based on fatigue, form, and other factors.
            Always warm up properly before attempting heavy lifts.
          </p>
        </div>
      </div>
    </div>
  );
}
