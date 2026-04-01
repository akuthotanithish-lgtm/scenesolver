import React from 'react';
import { useNavigate } from 'react-router-dom';
import { handleSuccess } from '../utils';
import Navbar from '../components/Navbar';
import Home from '../components/Home';
import KeyFeatures from '../components/KeyFeatures';
import Footer from '../components/Footer';

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('loggedInUser');
    handleSuccess('Case Closed. Logged out.');
    setTimeout(() => navigate('/login'), 1000);
  };

  return (
    <div className="min-h-screen bg-black text-zinc-300 font-sans relative overflow-x-hidden">
      {/* Gritty Crime Scene Background */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-40"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1625449281218-cbb6183f0aec?q=80&w=2000&auto=format&fit=crop')" }} 
      />
      {/* Blood red / police blue ambient gradient */}
      <div className="fixed inset-0 z-0 bg-gradient-to-br from-red-900/20 via-black/80 to-blue-900/10 mix-blend-multiply" />

      <div className="relative z-10">
        <Navbar handleLogout={handleLogout} />
        <main className="flex flex-col gap-24 pb-20 pt-10">
          <div id="home"><Home /></div>
          <div id="features"><KeyFeatures /></div>
        </main>
        <Footer />
      </div>
    </div>
  );
}