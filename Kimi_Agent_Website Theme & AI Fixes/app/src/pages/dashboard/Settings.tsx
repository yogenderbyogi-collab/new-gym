import { useState } from 'react';
import { User, Bell, Lock, Palette, Globe, Moon, Sun } from 'lucide-react';

export default function Settings() {
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState({
    workout: true,
    meals: true,
    water: true,
    streak: true,
  });
  const [units, setUnits] = useState('metric');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black mb-2">SETTINGS</h1>
        <p className="text-gray-400">Manage your account preferences.</p>
      </div>

      {/* Profile */}
      <div className="bg-[#111] border border-[#222] rounded-xl p-6">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <User size={18} className="text-red-400" />
          Profile
        </h2>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center text-2xl font-bold">
            Y
          </div>
          <div>
            <p className="font-semibold">Yogender Kumar</p>
            <p className="text-sm text-gray-500">yogender@email.com</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            placeholder="Full Name"
            defaultValue="Yogender Kumar"
            className="bg-[#0a0a0a] border border-[#222] rounded-lg py-3 px-4 text-white focus:outline-none focus:border-red-500"
          />
          <input
            placeholder="Email"
            defaultValue="yogender@email.com"
            className="bg-[#0a0a0a] border border-[#222] rounded-lg py-3 px-4 text-white focus:outline-none focus:border-red-500"
          />
          <input
            placeholder="Phone"
            defaultValue="+91 98765 43210"
            className="bg-[#0a0a0a] border border-[#222] rounded-lg py-3 px-4 text-white focus:outline-none focus:border-red-500"
          />
          <input
            placeholder="Age"
            defaultValue="25"
            className="bg-[#0a0a0a] border border-[#222] rounded-lg py-3 px-4 text-white focus:outline-none focus:border-red-500"
          />
        </div>
      </div>

      {/* Appearance */}
      <div className="bg-[#111] border border-[#222] rounded-xl p-6">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Palette size={18} className="text-red-400" />
          Appearance
        </h2>
        <div className="flex items-center justify-between p-4 bg-[#0a0a0a] rounded-lg">
          <div className="flex items-center gap-3">
            {darkMode ? <Moon size={18} className="text-gray-400" /> : <Sun size={18} className="text-yellow-400" />}
            <span>Dark Mode</span>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`w-12 h-6 rounded-full transition-all relative ${darkMode ? 'bg-red-500' : 'bg-[#333]'}`}
          >
            <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all ${darkMode ? 'left-6' : 'left-0.5'}`} />
          </button>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-[#111] border border-[#222] rounded-xl p-6">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Bell size={18} className="text-red-400" />
          Notifications
        </h2>
        <div className="space-y-3">
          {Object.entries(notifications).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between p-4 bg-[#0a0a0a] rounded-lg">
              <span className="capitalize">{key} Reminders</span>
              <button
                onClick={() => setNotifications(prev => ({ ...prev, [key]: !value }))}
                className={`w-12 h-6 rounded-full transition-all relative ${value ? 'bg-red-500' : 'bg-[#333]'}`}
              >
                <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all ${value ? 'left-6' : 'left-0.5'}`} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Units */}
      <div className="bg-[#111] border border-[#222] rounded-xl p-6">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Globe size={18} className="text-red-400" />
          Units
        </h2>
        <div className="flex gap-3">
          <button
            onClick={() => setUnits('metric')}
            className={`flex-1 py-3 rounded-lg text-sm font-semibold transition-all ${
              units === 'metric' ? 'bg-red-500 text-white' : 'bg-[#0a0a0a] border border-[#222] text-gray-400'
            }`}
          >
            Metric (kg, cm)
          </button>
          <button
            onClick={() => setUnits('imperial')}
            className={`flex-1 py-3 rounded-lg text-sm font-semibold transition-all ${
              units === 'imperial' ? 'bg-red-500 text-white' : 'bg-[#0a0a0a] border border-[#222] text-gray-400'
            }`}
          >
            Imperial (lbs, ft)
          </button>
        </div>
      </div>

      {/* Security */}
      <div className="bg-[#111] border border-[#222] rounded-xl p-6">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Lock size={18} className="text-red-400" />
          Security
        </h2>
        <div className="space-y-3">
          <button className="w-full p-4 bg-[#0a0a0a] rounded-lg text-left hover:bg-[#161616] transition-all">
            <p className="font-semibold">Change Password</p>
            <p className="text-sm text-gray-500">Update your account password</p>
          </button>
          <button className="w-full p-4 bg-[#0a0a0a] rounded-lg text-left hover:bg-[#161616] transition-all">
            <p className="font-semibold">Two-Factor Authentication</p>
            <p className="text-sm text-gray-500">Enable 2FA for extra security</p>
          </button>
        </div>
      </div>

      {/* Save */}
      <button className="w-full py-4 gradient-btn rounded-xl font-bold text-white">
        SAVE CHANGES
      </button>
    </div>
  );
}
