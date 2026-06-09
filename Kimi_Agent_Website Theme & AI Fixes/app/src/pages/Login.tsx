import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Flame, ArrowRight, User, Lock, Eye, EyeOff, ChevronLeft } from 'lucide-react';
import AnimatedBackground from '../components/effects/AnimatedBackground';

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ username: '', password: '', rememberMe: false });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white relative overflow-hidden flex">
      <AnimatedBackground />

      {/* Left Side - Image */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&h=800&fit=crop"
          alt="Gym"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />

        {/* Logo on image */}
        <div className="absolute bottom-12 left-12 z-20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center">
              <Flame size={28} className="text-white" />
            </div>
          </div>
          <h2 className="text-4xl font-black tracking-wider">
            MY<span className="text-red-500">GYM</span>
          </h2>
          <p className="text-gray-400 mt-2">Live Your Best Life.</p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center relative z-10 p-6 lg:p-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center">
              <Flame size={20} className="text-white" />
            </div>
            <span className="text-xl font-bold tracking-wider">
              MY<span className="text-red-500">GYM</span>
            </span>
          </div>

          <h1 className="text-4xl font-black mb-2">
            WELCOME TO <span className="text-red-500">MYGYM</span>.
          </h1>
          <p className="text-gray-400 mb-8">
            We provide access to the best fitness and wellness services in your zone.
          </p>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-gray-400 tracking-wider mb-2">
                USERNAME
              </label>
              <div className="relative">
                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  placeholder="Enter your username"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  className="w-full bg-[#111] border border-[#222] rounded-lg py-3.5 pl-12 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-red-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-400 tracking-wider mb-2">
                PASSWORD
              </label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full bg-[#111] border border-[#222] rounded-lg py-3.5 pl-12 pr-12 text-white placeholder-gray-600 focus:outline-none focus:border-red-500 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.rememberMe}
                  onChange={(e) => setFormData({ ...formData, rememberMe: e.target.checked })}
                  className="w-4 h-4 rounded border-[#333] bg-[#111] text-red-500 focus:ring-red-500"
                />
                <span className="text-sm text-gray-400">REMEMBER ME</span>
              </label>
              <button type="button" className="text-sm text-red-400 hover:text-red-300 transition-colors">
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              className="w-full py-4 gradient-btn rounded-lg font-bold text-white flex items-center justify-center gap-2 transition-all duration-200 hover:shadow-lg hover:shadow-red-500/20"
            >
              LOGIN <ArrowRight size={18} />
            </button>

            <p className="text-center text-gray-400 text-sm">
              Don't have an account?{' '}
              <button type="button" className="text-red-400 hover:text-red-300 font-semibold transition-colors">
                Sign up
              </button>
            </p>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#222]" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-4 bg-[#0a0a0a] text-gray-500">Or</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/')}
              className="w-full py-3 flex items-center justify-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
            >
              <ChevronLeft size={16} /> BACK TO HOME
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
