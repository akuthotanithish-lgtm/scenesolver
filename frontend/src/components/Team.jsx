import React from 'react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

const TEAM = [
  { name: "Arlagadda Akshay", role: "Lead Investigator" },
  { name: "Ritesh Kovid", role: "Forensic Analyst" },
  { name: "Aleti Preetham", role: "Neural Systems" },
  { name: "Badam Varshitha", role: "Data Retrieval" },
  { name: "Batchu Sai Nikhil", role: "Evidence DB" },
  { name: "Joseph", role: "Field Operations" },
];

export default function Team() {
  return (
    <section className="max-w-7xl mx-auto px-6">
      <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-8 border-l-4 border-red-600 pl-4">
        The Detectives
      </h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {TEAM.map((member, i) => (
          <div key={i} className="bg-zinc-900/50 border border-zinc-800 p-4 flex flex-col hover:bg-zinc-900 transition-colors">
            <div className="w-12 h-12 bg-zinc-800 mb-4 flex items-center justify-center text-zinc-600 font-black text-xl">
              {member.name.charAt(0)}
            </div>
            <h3 className="font-bold text-white uppercase tracking-wider">{member.name}</h3>
            <p className="text-xs text-red-500 font-mono tracking-widest mt-1 mb-4">{member.role}</p>
            
            <div className="flex gap-3 mt-auto border-t border-zinc-800 pt-3">
              <FaLinkedin className="text-zinc-500 hover:text-white cursor-pointer" />
              <FaGithub className="text-zinc-500 hover:text-white cursor-pointer" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}