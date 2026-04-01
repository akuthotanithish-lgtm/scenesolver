/* ══════════════════════════════════════════════════════
   GET STARTED
══════════════════════════════════════════════════════ */
import React from 'react';
import { useNavigate } from 'react-router-dom';

const GS_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Share+Tech+Mono&family=Syne:wght@700;800&display=swap');

.gs-root {
  padding: 4rem 2rem 6rem;
  max-width: 1100px;
  margin: 0 auto;
}

.gs-hdr {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 4rem;
}
.gs-hdr-line { flex:1; height:1px; background:linear-gradient(90deg,rgba(0,245,255,.3),transparent); }
.gs-hdr-label { font-family:'Share Tech Mono',monospace; font-size:.55rem; letter-spacing:.35em; color:rgba(0,245,255,.4); white-space:nowrap; }

/* ── Steps ── */
.gs-steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  background: rgba(0,245,255,.06);
  border: 1px solid rgba(0,245,255,.08);
  border-radius: 6px;
  overflow: hidden;
  margin-bottom: 4rem;
}
@media(max-width:768px){ .gs-steps { grid-template-columns: 1fr 1fr; } }
@media(max-width:480px){ .gs-steps { grid-template-columns: 1fr; } }

.gs-step {
  background: #020d18;
  padding: 2rem 1.5rem;
  position: relative;
  overflow: hidden;
  transition: background .3s;
}
.gs-step:hover { background: #030f1f; }

/* Step number watermark */
.gs-step-num {
  position: absolute;
  top: -8px; right: 12px;
  font-family: 'Orbitron', sans-serif;
  font-size: 4.5rem;
  font-weight: 900;
  color: rgba(0,245,255,.04);
  line-height: 1;
  pointer-events: none;
  user-select: none;
}

/* Icon */
.gs-step-icon {
  width: 42px; height: 42px;
  border: 1px solid rgba(0,245,255,.2);
  border-radius: 5px;
  display: flex; align-items: center; justify-content: center;
  background: rgba(0,0,0,.4);
  margin-bottom: 1.2rem;
  transition: all .3s;
}
.gs-step:hover .gs-step-icon {
  border-color: rgba(0,245,255,.5);
  box-shadow: 0 0 15px rgba(0,245,255,.15);
}

.gs-step-tag {
  font-family: 'Share Tech Mono', monospace;
  font-size: .48rem;
  letter-spacing: .25em;
  color: rgba(0,245,255,.3);
  text-transform: uppercase;
  margin-bottom: .6rem;
}

.gs-step-title {
  font-family: 'Orbitron', sans-serif;
  font-size: .78rem;
  font-weight: 700;
  letter-spacing: .07em;
  text-transform: uppercase;
  color: #cce8f0;
  margin-bottom: .6rem;
}

.gs-step-desc {
  font-family: 'Share Tech Mono', monospace;
  font-size: .68rem;
  line-height: 1.8;
  color: rgba(170,210,220,.4);
  letter-spacing: .03em;
}

/* ── CTA section ── */
.gs-cta-block {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 3rem;
  align-items: center;
  background: rgba(0,245,255,.03);
  border: 1px solid rgba(0,245,255,.1);
  border-radius: 6px;
  padding: 3rem;
  position: relative;
  overflow: hidden;
}
@media(max-width:768px){ .gs-cta-block { grid-template-columns:1fr; gap:2rem; } }

.gs-cta-block::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0; height: 1px;
  background: linear-gradient(90deg, transparent, rgba(0,245,255,.4) 40%, rgba(127,255,0,.2) 60%, transparent);
}

.gs-cta-overline {
  font-family: 'Share Tech Mono', monospace;
  font-size: .52rem;
  letter-spacing: .3em;
  color: rgba(127,255,0,.5);
  text-transform: uppercase;
  margin-bottom: 1rem;
  display: flex; align-items: center; gap: 10px;
}
.gs-cta-overline::before { content:''; width:16px; height:1px; background:rgba(127,255,0,.4); }

.gs-cta-title {
  font-family: 'Syne', sans-serif;
  font-size: clamp(1.6rem, 3.5vw, 2.4rem);
  font-weight: 800;
  letter-spacing: -.02em;
  color: #e8f4f8;
  margin-bottom: 1rem;
  line-height: 1.1;
}

.gs-cta-desc {
  font-family: 'Share Tech Mono', monospace;
  font-size: .72rem;
  line-height: 1.9;
  color: rgba(170,210,220,.45);
  max-width: 480px;
}

.gs-cta-btn {
  font-family: 'Orbitron', sans-serif;
  font-size: .65rem;
  font-weight: 700;
  letter-spacing: .2em;
  text-transform: uppercase;
  color: #000508;
  background: linear-gradient(135deg, #00f5ff, #00b4cf);
  border: none;
  padding: 18px 44px;
  border-radius: 4px;
  cursor: pointer;
  white-space: nowrap;
  position: relative;
  overflow: hidden;
  transition: all .3s;
  box-shadow: 0 0 30px rgba(0,245,255,.3), inset 0 1px 0 rgba(255,255,255,.2);
  display: flex; align-items: center; gap: 10px;
}
.gs-cta-btn::before {
  content:'';
  position:absolute; top:-50%; left:-80%;
  width:50%; height:200%;
  background:rgba(255,255,255,.25);
  transform:skewX(-20deg);
  transition:left .5s;
}
.gs-cta-btn:hover { transform:translateY(-2px); box-shadow:0 0 50px rgba(0,245,255,.6),0 8px 30px rgba(0,0,0,.5); }
.gs-cta-btn:hover::before { left:130%; }
`;

const STEPS = [
  {
    num: '01',
    tag: 'UPLOAD',
    title: 'Drop Your Scene',
    desc: 'Upload an image or video of any crime scene — JPG, PNG, MP4, MOV up to 4K resolution.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00f5ff" strokeWidth="1.5">
        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
        <polyline points="17 8 12 3 7 8"/>
        <line x1="12" y1="3" x2="12" y2="15"/>
      </svg>
    ),
  },
  {
    num: '02',
    tag: 'PROCESS',
    title: 'AI Takes Over',
    desc: 'The neural engine runs 47-layer inference, detecting objects, patterns, and behavioral cues simultaneously.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7fff00" strokeWidth="1.5">
        <circle cx="12" cy="12" r="3"/>
        <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
      </svg>
    ),
  },
  {
    num: '03',
    tag: 'ANALYZE',
    title: 'Review Findings',
    desc: 'Get a classified intel brief: crime type, evidence map, behavioral sequence, and threat assessment.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffd60a" strokeWidth="1.5">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
      </svg>
    ),
  },
  {
    num: '04',
    tag: 'EXPORT',
    title: 'Export & Deploy',
    desc: 'Download the full JSON report for your investigation system or share directly with your team.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ff006e" strokeWidth="1.5">
        <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
      </svg>
    ),
  },
];

export function GetStarted() {
  const navigate = useNavigate();
  return (
    <>
      <style>{GS_CSS}</style>
      <section className="gs-root">
        <div className="gs-hdr">
          <div className="gs-hdr-label">◈ SECTION_04 // DEPLOYMENT PROTOCOL</div>
          <div className="gs-hdr-line" />
        </div>

        <div className="gs-steps">
          {STEPS.map((s) => (
            <div className="gs-step" key={s.num}>
              <div className="gs-step-num">{s.num}</div>
              <div className="gs-step-icon">{s.icon}</div>
              <div className="gs-step-tag">STEP_{s.num}</div>
              <div className="gs-step-title">{s.title}</div>
              <div className="gs-step-desc">{s.desc}</div>
            </div>
          ))}
        </div>

        <div className="gs-cta-block">
          <div>
            <div className="gs-cta-overline">Ready When You Are</div>
            <div className="gs-cta-title">Solve Your First<br />Scene in 60 Seconds</div>
            <div className="gs-cta-desc">
              No setup. No training required. Just upload a scene and let the neural engine deliver
              intelligence your investigators can act on immediately.
            </div>
          </div>
          <button className="gs-cta-btn" onClick={() => navigate('/tool')}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
            </svg>
            Launch Console
          </button>
        </div>
      </section>
    </>
  );
}

/* ══════════════════════════════════════════════════════
   SCROLLING WORDS
══════════════════════════════════════════════════════ */
const SW_CSS = `
.sw-root {
  overflow: hidden;
  padding: 1.5rem 0;
  position: relative;
  border-top: 1px solid rgba(0,245,255,.05);
  border-bottom: 1px solid rgba(0,245,255,.05);
}

.sw-root::before,
.sw-root::after {
  content:'';
  position:absolute;
  top:0; bottom:0;
  width:120px;
  z-index:2;
  pointer-events:none;
}
.sw-root::before { left:0; background:linear-gradient(90deg,#020408,transparent); }
.sw-root::after  { right:0; background:linear-gradient(90deg,transparent,#020408); }

.sw-track {
  display: flex;
  gap: 0;
  white-space: nowrap;
  animation: swScroll 28s linear infinite;
}
.sw-track:hover { animation-play-state: paused; }

@keyframes swScroll {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

.sw-item {
  display: inline-flex;
  align-items: center;
  padding: 0 2.5rem;
  font-family: 'Orbitron', sans-serif;
  font-size: clamp(.75rem, 1.5vw, 1rem);
  font-weight: 700;
  letter-spacing: .15em;
  text-transform: uppercase;
  white-space: nowrap;
  transition: color .3s;
}

.sw-item.dim   { color: rgba(0,245,255,.2); }
.sw-item.mid   { color: rgba(0,245,255,.4); }
.sw-item.bright { color: rgba(0,245,255,.65); }
.sw-item.lime  { color: rgba(127,255,0,.4); }
.sw-item.pink  { color: rgba(255,0,110,.3); }

.sw-sep {
  color: rgba(0,245,255,.15);
  font-size: .6rem;
  display: inline-block;
  padding: 0 .5rem;
}
`;

const SW_WORDS = [
  { text: 'Neural Forensics',    cls: 'bright' },
  { text: '◈',                  cls: 'sw-sep' },
  { text: 'Crime Classification',cls: 'dim' },
  { text: '◈',                  cls: 'sw-sep' },
  { text: 'Evidence Mapping',    cls: 'mid' },
  { text: '◈',                  cls: 'sw-sep' },
  { text: 'Deep Learning',       cls: 'lime' },
  { text: '◈',                  cls: 'sw-sep' },
  { text: 'Real-Time Detection', cls: 'bright' },
  { text: '◈',                  cls: 'sw-sep' },
  { text: 'Behavioral AI',       cls: 'dim' },
  { text: '◈',                  cls: 'sw-sep' },
  { text: 'Scene Intelligence',  cls: 'mid' },
  { text: '◈',                  cls: 'sw-sep' },
  { text: 'Forensic Vision',     cls: 'pink' },
  { text: '◈',                  cls: 'sw-sep' },
  { text: 'Threat Assessment',   cls: 'bright' },
  { text: '◈',                  cls: 'sw-sep' },
  { text: 'Suspect Profiling',   cls: 'dim' },
  { text: '◈',                  cls: 'sw-sep' },
];

export function ScrollingWords() {
  const doubled = [...SW_WORDS, ...SW_WORDS];
  return (
    <>
      <style>{SW_CSS}</style>
      <div className="sw-root">
        <div className="sw-track">
          {doubled.map((w, i) => (
            <span key={i} className={`sw-item ${w.cls}`}>{w.text}</span>
          ))}
        </div>
      </div>
    </>
  );
}

/* ══════════════════════════════════════════════════════
   FOOTER
══════════════════════════════════════════════════════ */
const FT_CSS = `
.ft-root {
  background: #000305;
  border-top: 1px solid rgba(0,245,255,.07);
  padding: 3rem 2rem 2rem;
  position: relative;
  overflow: hidden;
}

.ft-root::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0; height: 1px;
  background: linear-gradient(90deg, transparent, rgba(0,245,255,.3) 30%, rgba(127,255,0,.15) 70%, transparent);
}

.ft-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 3rem;
  max-width: 1100px;
  margin: 0 auto 3rem;
}
@media(max-width:768px){ .ft-grid { grid-template-columns:1fr 1fr; } }
@media(max-width:480px){ .ft-grid { grid-template-columns:1fr; } }

.ft-brand {}

.ft-logo-text {
  font-family: 'Orbitron', sans-serif;
  font-size: 1.2rem;
  font-weight: 900;
  color: #00f5ff;
  text-shadow: 0 0 20px rgba(0,245,255,.4);
  letter-spacing: .05em;
  margin-bottom: .5rem;
}

.ft-logo-sub {
  font-family: 'Share Tech Mono', monospace;
  font-size: .5rem;
  letter-spacing: .25em;
  color: rgba(0,245,255,.25);
  text-transform: uppercase;
  margin-bottom: 1rem;
}

.ft-brand-desc {
  font-family: 'Share Tech Mono', monospace;
  font-size: .65rem;
  line-height: 1.9;
  color: rgba(170,210,220,.35);
  letter-spacing: .04em;
  max-width: 280px;
}

/* Status badge */
.ft-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 1.2rem;
  background: rgba(127,255,0,.04);
  border: 1px solid rgba(127,255,0,.15);
  border-radius: 2px;
  padding: 4px 10px;
  font-family: 'Share Tech Mono', monospace;
  font-size: .5rem;
  letter-spacing: .15em;
  color: rgba(127,255,0,.5);
}

.ft-status-dot {
  width: 5px; height: 5px;
  border-radius: 50%;
  background: #7fff00;
  box-shadow: 0 0 5px #7fff00;
  animation: ftBlink 1.5s ease-in-out infinite;
}
@keyframes ftBlink { 0%,100%{opacity:1} 50%{opacity:.2} }

/* Link columns */
.ft-col-title {
  font-family: 'Orbitron', sans-serif;
  font-size: .6rem;
  font-weight: 700;
  letter-spacing: .2em;
  text-transform: uppercase;
  color: rgba(0,245,255,.4);
  margin-bottom: 1.2rem;
  padding-bottom: .6rem;
  border-bottom: 1px solid rgba(0,245,255,.07);
}

.ft-links {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: .6rem;
}

.ft-link {
  font-family: 'Share Tech Mono', monospace;
  font-size: .65rem;
  letter-spacing: .08em;
  color: rgba(170,210,220,.35);
  text-decoration: none;
  transition: color .2s;
  display: flex; align-items: center; gap: 6px;
  cursor: pointer;
}

.ft-link::before {
  content: '▸';
  font-size: .4rem;
  color: rgba(0,245,255,.2);
  transition: color .2s;
}

.ft-link:hover { color: rgba(0,245,255,.7); }
.ft-link:hover::before { color: rgba(0,245,255,.5); }

/* Bottom bar */
.ft-bottom {
  max-width: 1100px;
  margin: 0 auto;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(0,245,255,.05);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.ft-copy {
  font-family: 'Share Tech Mono', monospace;
  font-size: .52rem;
  letter-spacing: .12em;
  color: rgba(0,245,255,.2);
}

.ft-version {
  font-family: 'Share Tech Mono', monospace;
  font-size: .52rem;
  letter-spacing: .15em;
  color: rgba(127,255,0,.25);
}
`;

export function Footer() {
  return (
    <>
      <style>{FT_CSS}</style>
      <footer className="ft-root">
        <div className="ft-grid">
          <div className="ft-brand">
            <div className="ft-logo-text">SceneSolver</div>
            <div className="ft-logo-sub">Neural Intelligence System</div>
            <div className="ft-brand-desc">
              AI-powered forensic analysis built for law enforcement agencies
              across India. Classifying crime scenes with precision that
              redefines what investigation means.
            </div>
            <div className="ft-status">
              <div className="ft-status-dot" />
              ALL SYSTEMS OPERATIONAL
            </div>
          </div>

          {[
            {
              title: 'Platform',
              links: ['Forensic Console', 'Video Analysis', 'Evidence API', 'Batch Processing', 'On-Premise Deploy'],
            },
            {
              title: 'Intelligence',
              links: ['Crime Database', 'Neural Models', 'Behavior Engine', 'Report Builder', 'Case Archive'],
            },
            {
              title: 'Organization',
              links: ['About the System', 'Research Division', 'Security & Privacy', 'Contact Division', 'Documentation'],
            },
          ].map(col => (
            <div key={col.title}>
              <div className="ft-col-title">{col.title}</div>
              <ul className="ft-links">
                {col.links.map(l => <li key={l}><a className="ft-link">{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>

        <div className="ft-bottom">
          <div className="ft-copy">© 2025 SceneSolver — Neural Forensics Division · India · All rights reserved</div>
          <div className="ft-version">v4.1.0-NEURAL · BUILD 20250313</div>
        </div>
      </footer>
    </>
  );
}

export default GetStarted;