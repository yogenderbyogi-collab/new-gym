import { useState } from 'react';
import { NavLink, useNavigate, Outlet } from 'react-router';
import {
  LayoutDashboard,
  Home,
  Dumbbell,
  CalendarDays,
  TrendingUp,
  Apple,
  Flame,
  QrCode,
  Droplets,
  Timer,
  Calculator,
  BrainCircuit,
  Bell,
  Settings,
  LogOut,
  Menu,
  X,
  Flame as FlameIcon,
} from 'lucide-react';
import AnimatedBackground from './effects/AnimatedBackground';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/dashboard/home', icon: Home, label: 'Home' },
  { to: '/dashboard/workouts', icon: Dumbbell, label: 'My Workouts' },
  { to: '/dashboard/schedule', icon: CalendarDays, label: 'Schedule' },
  { to: '/dashboard/body-stats', icon: TrendingUp, label: 'Body Stats' },
  { to: '/dashboard/nutrition', icon: Apple, label: 'Nutrition' },
  { to: '/dashboard/streak', icon: Flame, label: 'Streak' },
  { to: '/dashboard/qr', icon: QrCode, label: 'Membership QR' },
  { to: '/dashboard/water', icon: Droplets, label: 'Water' },
  { to: '/dashboard/timer', icon: Timer, label: 'Timer' },
  { to: '/dashboard/1rm', icon: Calculator, label: '1RM Calculator' },
  { to: '/dashboard/ai-workout', icon: BrainCircuit, label: 'AI Workout' },
];

const bottomNavItems = [
  { to: '/dashboard/notifications', icon: Bell, label: 'Notifications' },
  { to: '/dashboard/settings', icon: Settings, label: 'Settings' },
];

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white relative">
      <AnimatedBackground />

      {/* Mobile sidebar toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-[#1a1a1a] rounded-lg border border-[#333]"
      >
        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full w-64 bg-[#0d0d0d] border-r border-[#1a1a1a] z-40 flex flex-col transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-64'
        }`}
      >
        {/* Logo */}
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center">
            <FlameIcon size={22} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-wider">
              MY<span className="text-red-500">GYM</span>
            </h1>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/dashboard'}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'sidebar-item-active text-red-400'
                    : 'text-gray-400 hover:text-white hover:bg-[#1a1a1a]'
                }`
              }
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}

          <div className="pt-4 pb-2">
            <div className="h-px bg-[#1a1a1a] mx-2" />
          </div>

          {bottomNavItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'sidebar-item-active text-red-400'
                    : 'text-gray-400 hover:text-white hover:bg-[#1a1a1a]'
                }`
              }
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* User Profile & Logout */}
        <div className="p-4 border-t border-[#1a1a1a]">
          <div className="flex items-center gap-3 mb-3 px-2">
            <div className="w-9 h-9 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center text-sm font-bold">
              Y
            </div>
            <div>
              <p className="text-sm font-medium">Yogender</p>
              <p className="text-xs text-gray-500">Basic Member</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2 w-full rounded-lg text-sm font-medium text-gray-400 hover:text-red-400 hover:bg-[#1a1a1a] transition-all duration-200"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 min-h-screen relative z-10">
        <div className="p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
