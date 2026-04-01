import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { handleError, handleSuccess } from '../utils';

export default function SignUp() {
  const [signUpInfo, setSignUpInfo] = useState({ username: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => setSignUpInfo({ ...signUpInfo, [e.target.name]: e.target.value });

  const handleSignUp = async (e) => {
    e.preventDefault();
    if (!signUpInfo.username || !signUpInfo.email || !signUpInfo.password) return handleError('ALL FIELDS REQUIRED.');

    try {
      const baseUrl = process.env.REACT_APP_NODE_URL || 'http://localhost:8080';
      const response = await fetch(`${baseUrl}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(signUpInfo)
      });
      const result = await response.json();

      if (result.success) {
        handleSuccess('CLEARANCE GRANTED. PROCEED TO LOGIN.');
        setTimeout(() => navigate('/login'), 1500);
      } else {
        handleError(result?.error?.details?.[0]?.message || result.message || 'REGISTRATION FAILED.');
      }
    } catch (error) {
      handleError("UPLINK FAILED.");
    }
  };

  return (
    <div className="min-h-screen bg-[#030508] flex flex-col justify-center items-center p-4 font-mono text-cyan-500 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black tracking-[0.3em] text-white drop-shadow-[0_0_10px_rgba(0,255,255,0.5)]">
            SCENE<span className="text-cyan-500">SOLVER</span>
          </h2>
          <p className="text-xs tracking-widest text-cyan-600 mt-2">NEW OPERATIVE REGISTRATION</p>
        </div>

        <div className="border border-cyan-500/30 bg-cyan-950/10 backdrop-blur-md p-8 relative">
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-500" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-500" />
          
          <form onSubmit={handleSignUp} className="space-y-5">
            <div>
              <label className="block text-[10px] tracking-widest text-cyan-400/70 mb-2">CALLSIGN [USERNAME]</label>
              <input
                name="username" type="text" required value={signUpInfo.username} onChange={handleChange}
                className="w-full bg-black/50 border border-cyan-500/30 text-cyan-300 px-4 py-2 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(0,255,255,0.2)] transition-all placeholder-cyan-900"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-widest text-cyan-400/70 mb-2">SECURE COMM CHANNEL [EMAIL]</label>
              <input
                name="email" type="email" required value={signUpInfo.email} onChange={handleChange}
                className="w-full bg-black/50 border border-cyan-500/30 text-cyan-300 px-4 py-2 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(0,255,255,0.2)] transition-all placeholder-cyan-900"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-widest text-cyan-400/70 mb-2">CRYPTOGRAPHIC KEY [PASSWORD]</label>
              <input
                name="password" type="password" required value={signUpInfo.password} onChange={handleChange}
                className="w-full bg-black/50 border border-cyan-500/30 text-cyan-300 px-4 py-2 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(0,255,255,0.2)] transition-all placeholder-cyan-900"
              />
            </div>

            <button type="submit" className="w-full border border-cyan-400 bg-cyan-500/10 hover:bg-cyan-500 text-cyan-400 hover:text-black font-bold tracking-[0.2em] py-3 text-sm transition-all shadow-[0_0_15px_rgba(0,255,255,0.1)] hover:shadow-[0_0_20px_rgba(0,255,255,0.5)] mt-4">
              SUBMIT DOSSIER
            </button>
          </form>

          <div className="mt-6 text-center text-xs tracking-widest border-t border-cyan-500/20 pt-4">
            <span className="text-cyan-600">EXISTING OPERATIVE? </span>
            <Link to="/login" className="text-cyan-400 hover:text-white transition-colors">
              AUTHENTICATE
            </Link>
          </div>
        </div>
      </div>
      <ToastContainer theme="dark" toastClassName="bg-black border border-cyan-500 text-cyan-400 font-mono text-sm" />
    </div>
  );
}