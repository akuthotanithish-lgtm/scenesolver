import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="max-w-7xl mx-auto px-6 pt-20 pb-10 flex flex-col items-center text-center">
      <div className="inline-block bg-yellow-500 text-black text-[10px] font-black uppercase tracking-[0.3em] px-4 py-1 mb-6 rotate-1">
        CRIME SCENE - DO NOT CROSS - CRIME SCENE
      </div>
      
      <h1 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter leading-none mb-6 drop-shadow-2xl">
        WE TURN PIXELS <br/>
        <span className="text-red-600">INTO EVIDENCE.</span>
      </h1>
      
      <p className="max-w-2xl text-lg text-zinc-400 font-mono mb-10">
        Upload security footage, dashcams, or photos. Our neural network detects weapons, classifies crimes, and maps suspect behavior in seconds.
      </p>
      
      <Link to="/tool" className="bg-red-700 hover:bg-red-600 text-white px-8 py-4 font-bold tracking-widest uppercase text-sm border-2 border-red-700 hover:border-red-500 transition-all shadow-[0_0_20px_rgba(220,38,38,0.4)]">
        Open Investigation
      </Link>
    </section>
  );
}