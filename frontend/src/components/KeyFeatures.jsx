import React from 'react';

const FEATURES = [
  { title: "WEAPON DETECTION", desc: "Instantly flags handguns, knives, and blunt objects in low-light footage.", tag: "EVIDENCE-01" },
  { title: "VIOLENCE CLASSIFICATION", desc: "Differentiates between armed robbery, street fights, and active shooters.", tag: "EVIDENCE-02" },
  { title: "BEHAVIORAL MAPPING", desc: "Tracks suspect movement and generates a timeline of the assault.", tag: "EVIDENCE-03" }
];

export default function KeyFeatures() {
  return (
    <section className="max-w-7xl mx-auto px-6">
      <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-8 border-l-4 border-red-600 pl-4">
        Forensic Capabilities
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {FEATURES.map((f, i) => (
          <div key={i} className="bg-zinc-950 border border-zinc-800 p-6 relative group hover:border-red-900 transition-colors">
            {/* Manila Folder / Evidence Tag Accent */}
            <div className="absolute top-0 right-0 bg-yellow-500 text-black text-[10px] font-bold px-2 py-1 tracking-widest">
              {f.tag}
            </div>
            <h3 className="text-xl font-bold text-white mb-3 mt-4">{f.title}</h3>
            <p className="text-zinc-500 text-sm font-mono leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}