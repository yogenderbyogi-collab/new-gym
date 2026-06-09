import { useNavigate } from 'react-router';
import { Flame, ArrowRight, Users, Trophy, Clock, Star } from 'lucide-react';
import AnimatedBackground from '../components/effects/AnimatedBackground';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white relative overflow-hidden">
      <AnimatedBackground />

      {/* Navigation */}
      <nav className="relative z-20 flex items-center justify-between px-6 lg:px-12 py-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center">
            <Flame size={22} className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-wider">
            MY<span className="text-red-500">GYM</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#home" className="text-sm text-gray-300 hover:text-red-400 transition-colors">HOME</a>
          <a href="#services" className="text-sm text-gray-300 hover:text-red-400 transition-colors">SERVICES</a>
          <a href="#support" className="text-sm text-gray-300 hover:text-red-400 transition-colors">SUPPORT</a>
          <a href="#contact" className="text-sm text-gray-300 hover:text-red-400 transition-colors">CONTACT</a>
        </div>
        <button
          onClick={() => navigate('/login')}
          className="px-6 py-2.5 bg-red-500 hover:bg-red-600 rounded-lg text-sm font-semibold transition-all duration-200"
        >
          LOGIN
        </button>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative z-10 px-6 lg:px-12 pt-16 lg:pt-24 pb-20">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-red-400 text-sm font-semibold tracking-widest mb-4">PREMIUM FITNESS</p>
            <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-6">
              LIVE YOUR<br />
              <span className="text-red-500">BEST</span><br />
              LIFE
            </h1>
            <p className="text-gray-400 text-lg mb-8 max-w-md">
              At MyGym, fitness is not just a destination — it's a journey towards a healthier, stronger you.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => navigate('/login')}
                className="px-8 py-3.5 bg-red-500 hover:bg-red-600 rounded-lg font-semibold transition-all duration-200 flex items-center gap-2"
              >
                GET STARTED <ArrowRight size={18} />
              </button>
              <button className="px-8 py-3.5 border border-[#333] hover:border-red-500 rounded-lg font-semibold transition-all duration-200">
                LEARN MORE
              </button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#111] border border-[#222] rounded-2xl p-6 hover:border-red-500/30 transition-all duration-300">
              <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center mb-4">
                <Clock size={24} className="text-red-400" />
              </div>
              <h3 className="text-3xl font-black text-red-500">5+</h3>
              <p className="text-gray-400 text-sm mt-1">YEARS OF SERVICE</p>
            </div>
            <div className="bg-[#111] border border-[#222] rounded-2xl p-6 hover:border-red-500/30 transition-all duration-300">
              <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center mb-4">
                <Users size={24} className="text-red-400" />
              </div>
              <h3 className="text-3xl font-black text-red-500">10+</h3>
              <p className="text-gray-400 text-sm mt-1">CERTIFIED TRAINERS</p>
            </div>
            <div className="bg-[#111] border border-[#222] rounded-2xl p-6 hover:border-red-500/30 transition-all duration-300">
              <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center mb-4">
                <Trophy size={24} className="text-red-400" />
              </div>
              <h3 className="text-3xl font-black text-red-500">786+</h3>
              <p className="text-gray-400 text-sm mt-1">HAPPY MEMBERS</p>
            </div>
            <div className="bg-[#111] border border-[#222] rounded-2xl p-6 hover:border-red-500/30 transition-all duration-300">
              <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center mb-4">
                <Star size={24} className="text-red-400" />
              </div>
              <h3 className="text-3xl font-black text-red-500">95%</h3>
              <p className="text-gray-400 text-sm mt-1">SATISFACTION</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 px-6 lg:px-12 py-16">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-[#111] to-[#151515] border border-[#222] rounded-3xl p-10 lg:p-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            READY TO START YOUR <span className="text-red-500">JOURNEY</span>?
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Join MyGym today and get access to world-class equipment, expert trainers, and a supportive community.
          </p>
          <div className="flex justify-center gap-4">
            <button
              onClick={() => navigate('/login')}
              className="px-8 py-3.5 bg-red-500 hover:bg-red-600 rounded-lg font-semibold transition-all duration-200"
            >
              JOIN NOW
            </button>
            <button className="px-8 py-3.5 border border-[#333] hover:border-red-500 rounded-lg font-semibold transition-all duration-200">
              CONTACT US
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#1a1a1a] px-6 lg:px-12 py-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center">
              <Flame size={16} className="text-white" />
            </div>
            <span className="font-bold tracking-wider">
              MY<span className="text-red-500">GYM</span>
            </span>
          </div>
          <p className="text-gray-500 text-sm">&copy; 2025 MyGym. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-red-400 transition-colors">Services</a>
            <a href="#" className="hover:text-red-400 transition-colors">Support</a>
            <a href="#" className="hover:text-red-400 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
