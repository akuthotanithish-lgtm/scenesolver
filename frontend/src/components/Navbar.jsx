import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar({ handleLogout }) {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem('token');

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-black/90 border-b border-zinc-900 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <div className="text-2xl font-black text-white tracking-tighter cursor-pointer" onClick={() => navigate('/dashboard')}>
          SCENE<span className="text-red-600">SOLVER</span>
        </div>

        {/* Links */}
        <div className="hidden md:flex gap-8">
          <button onClick={() => scrollTo('home')} className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-yellow-500 transition-colors">Briefing</button>
          <button onClick={() => scrollTo('features')} className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-yellow-500 transition-colors">Evidence AI</button>
        </div>

        {/* Action */}
        <div className="flex gap-4">
          <Link to="/tool" className="bg-white text-black text-xs font-bold uppercase tracking-widest px-4 py-2 hover:bg-zinc-300 transition-colors">
            Analyze Media
          </Link>
          {isLoggedIn && (
            <button onClick={handleLogout} className="text-xs font-bold uppercase tracking-widest text-red-500 hover:text-red-400 border border-red-900 px-4 py-2 hover:bg-red-950/30 transition-colors">
              Log Out
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}