import React, { useState, useRef, useCallback } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';

export default function ToolPage() {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const fileInputRef = useRef();

  const handleFile = useCallback((file) => {
    setUploadedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setResults(null);
  }, []);

  const analyzeFile = async () => {
    if (!uploadedFile) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('media', uploadedFile);
    try {
     const flaskUrl = process.env.REACT_APP_FLASK_URL || 'http://127.0.0.1:5000';
     const res = await axios.post(`${flaskUrl}/analyze`, formData);
      setResults(res.data);
    } catch (err) {
      alert('ANALYSIS FAILED. CHECK SERVER CONNECTION.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-300 font-sans">
      <Navbar handleLogout={() => {}} />

      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-2 h-8 bg-red-600" />
          <h1 className="text-4xl font-black text-white uppercase tracking-tighter">Evidence Processing</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* UPLOAD ZONE */}
          <div className="flex flex-col gap-4">
            <div 
              className="border-2 border-dashed border-zinc-700 bg-black/50 hover:border-red-600 transition-colors cursor-pointer flex flex-col items-center justify-center min-h-[400px] relative p-4"
              onClick={() => !previewUrl && fileInputRef.current.click()}
            >
              <input type="file" ref={fileInputRef} className="hidden" accept="image/*,video/*" onChange={(e) => e.target.files[0] && handleFile(e.target.files[0])} />
              
              {!previewUrl ? (
                <div className="text-center font-mono">
                  <div className="text-red-600 mb-4 text-4xl">✛</div>
                  <p className="text-white font-bold tracking-widest mb-2 uppercase">Drop Media Evidence</p>
                  <p className="text-xs text-zinc-600">JPG, PNG, MP4</p>
                </div>
              ) : (
                <div className="w-full h-full relative group">
                  {uploadedFile.type.startsWith('video') ? (
                    <video src={previewUrl} controls className="w-full h-full object-contain bg-black" />
                  ) : (
                    <img src={previewUrl} alt="Evidence" className="w-full h-full object-contain bg-black" />
                  )}
                  {loading && <div className="absolute inset-0 bg-red-900/20 animate-pulse border-2 border-red-600" />}
                </div>
              )}
            </div>

            {previewUrl && (
              <div className="flex justify-between items-center">
                <button onClick={() => { setPreviewUrl(null); setUploadedFile(null); setResults(null); }} className="text-xs font-mono text-zinc-500 hover:text-white uppercase tracking-widest">
                  [ Clear Evidence ]
                </button>
                <button onClick={analyzeFile} disabled={loading} className="bg-red-700 hover:bg-red-600 text-white px-6 py-3 font-bold tracking-widest uppercase text-sm transition-colors disabled:bg-zinc-800 disabled:text-zinc-600">
                  {loading ? 'Processing...' : 'Run Diagnostics'}
                </button>
              </div>
            )}
          </div>

          {/* RESULTS ZONE */}
          <div className="bg-zinc-900 border border-zinc-800 p-6 flex flex-col min-h-[400px]">
            <h2 className="text-xs font-bold text-zinc-500 uppercase tracking-[0.2em] mb-6 border-b border-zinc-800 pb-2">Forensic Report</h2>
            
            {!results && !loading ? (
              <div className="flex-1 flex items-center justify-center text-zinc-700 font-mono text-sm tracking-widest uppercase">
                Awaiting Upload
              </div>
            ) : loading ? (
              <div className="flex-1 flex flex-col items-center justify-center text-red-600 font-mono gap-4">
                <div className="w-8 h-8 border-2 border-red-600 border-t-transparent rounded-full animate-spin" />
                <p className="text-xs tracking-[0.2em]">ANALYZING PIXELS...</p>
              </div>
            ) : results ? (
              <div className="flex flex-col gap-6 font-mono">
                <div>
                  <p className="text-[10px] text-zinc-500 tracking-widest mb-1">CRIME CLASSIFICATION</p>
                  <p className="text-3xl font-black text-white uppercase tracking-tighter text-red-500">{results.crime}</p>
                </div>
                
                <div>
                  <p className="text-[10px] text-zinc-500 tracking-widest mb-2">IDENTIFIED OBJECTS</p>
                  <div className="flex flex-wrap gap-2">
                    {results.evidence.map((ev, i) => (
                      <span key={i} className="bg-zinc-950 border border-zinc-700 text-zinc-300 px-2 py-1 text-[10px] uppercase tracking-wider">
                        {ev}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[10px] text-zinc-500 tracking-widest mb-2">SCENE SUMMARY</p>
                  <p className="text-sm text-zinc-400 leading-relaxed bg-black/50 p-3 border-l-2 border-zinc-700">
                    {results.final_summary}
                  </p>
                </div>
              </div>
            ) : null}
          </div>

        </div>
      </main>
    </div>
  );
}