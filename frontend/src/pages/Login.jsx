import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { handleError, handleSuccess } from '../utils';

export default function Login() {
  const [loginInfo, setLoginInfo] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!loginInfo.email || !loginInfo.password) return handleError('Credentials required.');

    try {const baseUrl = process.env.REACT_APP_NODE_URL || 'http://localhost:8080';
const response = await fetch(`${baseUrl}/auth/login`,  {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginInfo)
      });
      const result = await response.json();

      if (result.success) {
        handleSuccess('Authentication successful. Establishing secure link...');
        localStorage.setItem('token', result.jwtToken);
        localStorage.setItem('loggedInUser', result.name);
        setTimeout(() => navigate('/dashboard'), 1500);
      } else {
        handleError(result.message || 'Access Denied. Invalid credentials.');
      }
    } catch (error) {
      handleError("Critical error: Server unreachable.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative bg-black font-sans text-zinc-200 overflow-hidden">
      
      {/* Cinematic Police Investigation Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-50 scale-105 transition-transform duration-[15s] hover:scale-100"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555921015-5532091f6026?q=80&w=2000&auto=format&fit=crop')" }}
      />
      
      {/* Moody Overlay Gradients (Deep Reds and Blacks) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-red-900/40 mix-blend-multiply" />
      
      {/* Scanline / CRT Monitor Effect overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.4)_50%)] bg-[length:100%_4px] pointer-events-none opacity-40" />

      {/* Advanced Login Console */}
      <div className="relative z-10 w-full max-w-lg p-10 bg-black/85 border border-zinc-800 backdrop-blur-md shadow-[0_0_60px_rgba(220,38,38,0.2)]">
        
        {/* Header Section */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-1.5 h-12 bg-red-600 animate-pulse shadow-[0_0_15px_#dc2626]" />
          <div>
            <h1 className="text-4xl font-black text-white tracking-tighter m-0 leading-none">
              SCENE<span className="text-red-600">SOLVER</span>
            </h1>
            <p className="text-[10px] text-zinc-400 font-mono tracking-[0.3em] uppercase mt-1">
              Forensic Intelligence Terminal
            </p>
          </div>
        </div>

        {/* Warning Box */}
        <div className="bg-red-950/40 border-l-2 border-red-600 p-3 mb-8">
          <p className="text-xs text-red-500 font-mono uppercase tracking-widest leading-relaxed">
            [ WARNING ] RESTRICTED LAW ENFORCEMENT PORTAL.
            UNAUTHORIZED ACCESS ATTEMPTS ARE LOGGED, TRACED, AND PROSECUTED.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2 font-mono">
              Investigator Badge / Email
            </label>
            <input
              type="email" required
              placeholder="Enter credentials..."
              value={loginInfo.email} onChange={(e) => setLoginInfo({...loginInfo, email: e.target.value})}
              className="w-full bg-zinc-900/60 border border-zinc-800 focus:border-red-600 focus:bg-zinc-900 text-white p-3 outline-none transition-all font-mono text-sm placeholder:text-zinc-700"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2 font-mono">
              Security Passcode
            </label>
            <input
              type="password" required
              placeholder="••••••••"
              value={loginInfo.password} onChange={(e) => setLoginInfo({...loginInfo, password: e.target.value})}
              className="w-full bg-zinc-900/60 border border-zinc-800 focus:border-red-600 focus:bg-zinc-900 text-white p-3 outline-none transition-all font-mono text-sm placeholder:text-zinc-700 tracking-widest"
            />
          </div>

          <button type="submit" className="w-full relative group bg-red-700 hover:bg-red-600 text-white font-bold py-4 uppercase tracking-widest text-sm transition-all overflow-hidden border border-red-500">
            <span className="relative z-10 flex items-center justify-center gap-3">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              Authorize Access
            </span>
            {/* Hover Sweep Animation */}
            <div className="absolute inset-0 bg-red-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
          </button>
        </form>

        {/* Footer Links */}
        <div className="mt-8 flex items-center justify-between border-t border-zinc-800 pt-4">
          <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_#22c55e]" /> SYS: SECURE
          </p>
          <Link to="/signup" className="text-[10px] text-zinc-400 hover:text-red-500 font-mono uppercase tracking-widest transition-colors flex items-center gap-1">
            Request Clearance <span className="text-red-600">→</span>
          </Link>
        </div>
      </div>
      <ToastContainer theme="dark" position="bottom-right" />
    </div>
  );
}