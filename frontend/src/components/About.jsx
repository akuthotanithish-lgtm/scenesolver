import React, { useRef, useEffect, useState } from 'react';

/* ══════════════════════════════════════════════════════
   ABOUT — EDITORIAL SPLIT LAYOUT
   Left: Mission statement + philosophy
   Right: Timeline of capabilities + system architecture
══════════════════════════════════════════════════════ */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Share+Tech+Mono&family=Syne:wght@700;800&display=swap');

.about-root {
  padding: 4rem 2rem 5rem;
  max-width: 1100px;
  margin: 0 auto;
  position: relative;
}

/* ── Section header ── */
.about-hdr {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 4rem;
}

.about-hdr-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, rgba(0,245,255,.3), transparent);
}

.about-hdr-label {
  font-family: 'Share Tech Mono', monospace;
  font-size: .55rem;
  letter-spacing: .35em;
  color: rgba(0,245,255,.4);
  white-space: nowrap;
}

/* ── Two-column grid ── */
.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
}

@media(max-width: 768px) {
  .about-grid { grid-template-columns: 1fr; gap: 3rem; }
}

/* ── Left: Mission ── */
.about-mission {}

.about-eyebrow {
  font-family: 'Share Tech Mono', monospace;
  font-size: .55rem;
  letter-spacing: .3em;
  color: rgba(127,255,0,.5);
  text-transform: uppercase;
  margin-bottom: 1.2rem;
  display: flex;
  align-items: center;
  gap: 8px;
}
.about-eyebrow::before {
  content: '';
  width: 20px; height: 1px;
  background: rgba(127,255,0,.4);
}

.about-title {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: clamp(2rem, 4vw, 3rem);
  line-height: 1.05;
  letter-spacing: -.02em;
  color: #e8f4f8;
  margin-bottom: 1.8rem;
}

.about-title-hl {
  display: block;
  color: #00f5ff;
  text-shadow: 0 0 30px rgba(0,245,255,.4);
}

.about-body {
  font-family: 'Share Tech Mono', monospace;
  font-size: .82rem;
  line-height: 2;
  color: rgba(180,220,235,.55);
  letter-spacing: .03em;
  margin-bottom: 1.5rem;
}

.about-body-accent {
  color: rgba(0,245,255,.7);
  font-style: normal;
}

/* Philosophy quote block */
.about-quote {
  border-left: 2px solid rgba(0,245,255,.25);
  padding: 1rem 1.5rem;
  margin: 2rem 0;
  background: rgba(0,245,255,.03);
  border-radius: 0 4px 4px 0;
  position: relative;
}

.about-quote::before {
  content: '"';
  position: absolute;
  top: -10px; left: 14px;
  font-family: 'Syne', sans-serif;
  font-size: 3rem;
  color: rgba(0,245,255,.15);
  line-height: 1;
}

.about-quote-text {
  font-family: 'Share Tech Mono', monospace;
  font-size: .78rem;
  line-height: 1.8;
  color: rgba(200,230,240,.6);
  letter-spacing: .04em;
  font-style: italic;
}

.about-quote-attr {
  font-family: 'Share Tech Mono', monospace;
  font-size: .5rem;
  letter-spacing: .2em;
  color: rgba(0,245,255,.3);
  margin-top: .6rem;
  text-transform: uppercase;
}

/* Tech pill tags */
.about-tags {
  display: flex;
  flex-wrap: wrap;
  gap: .5rem;
  margin-top: 2rem;
}

.about-tag {
  font-family: 'Share Tech Mono', monospace;
  font-size: .55rem;
  letter-spacing: .12em;
  text-transform: uppercase;
  padding: 4px 12px;
  border-radius: 2px;
  border: 1px solid rgba(0,245,255,.15);
  color: rgba(0,245,255,.5);
  background: rgba(0,245,255,.03);
  transition: all .2s;
  cursor: default;
}

.about-tag:hover {
  border-color: rgba(0,245,255,.4);
  color: #00f5ff;
  background: rgba(0,245,255,.07);
  box-shadow: 0 0 10px rgba(0,245,255,.1);
}

/* ── Right: Timeline ── */
.about-timeline {
  position: relative;
  padding-left: 28px;
}

/* Vertical line */
.about-timeline::before {
  content: '';
  position: absolute;
  left: 0; top: 0; bottom: 0;
  width: 1px;
  background: linear-gradient(180deg,
    transparent,
    rgba(0,245,255,.3) 10%,
    rgba(0,245,255,.3) 90%,
    transparent
  );
}

.tl-item {
  position: relative;
  margin-bottom: 2.5rem;
  opacity: 0;
  transform: translateX(20px);
  transition: opacity .6s ease, transform .6s ease;
}

.tl-item.visible {
  opacity: 1;
  transform: translateX(0);
}

/* Dot on line */
.tl-dot {
  position: absolute;
  left: -33px; top: 4px;
  width: 10px; height: 10px;
  border-radius: 50%;
  border: 1px solid rgba(0,245,255,.5);
  background: rgba(0,8,18,1);
  display: flex; align-items: center; justify-content: center;
}

.tl-dot-inner {
  width: 4px; height: 4px;
  border-radius: 50%;
  background: #00f5ff;
  box-shadow: 0 0 6px #00f5ff;
  animation: tlPulse 2s ease-in-out infinite;
}

@keyframes tlPulse { 0%,100%{opacity:1} 50%{opacity:.3} }

.tl-item:nth-child(2) .tl-dot-inner { background: #7fff00; box-shadow: 0 0 6px #7fff00; }
.tl-item:nth-child(3) .tl-dot-inner { background: #ffd60a; box-shadow: 0 0 6px #ffd60a; }
.tl-item:nth-child(4) .tl-dot-inner { background: #ff006e; box-shadow: 0 0 6px #ff006e; }
.tl-item:nth-child(5) .tl-dot-inner { background: #00f5ff; box-shadow: 0 0 6px #00f5ff; }

.tl-code {
  font-family: 'Share Tech Mono', monospace;
  font-size: .48rem;
  letter-spacing: .25em;
  color: rgba(0,245,255,.3);
  margin-bottom: .4rem;
  text-transform: uppercase;
}

.tl-title {
  font-family: 'Orbitron', sans-serif;
  font-size: .78rem;
  font-weight: 700;
  letter-spacing: .08em;
  color: #cce8f0;
  margin-bottom: .5rem;
  text-transform: uppercase;
}

.tl-desc {
  font-family: 'Share Tech Mono', monospace;
  font-size: .72rem;
  line-height: 1.8;
  color: rgba(170,210,220,.45);
  letter-spacing: .03em;
}

/* ── Architecture diagram (ASCII-art style) ── */
.about-arch {
  margin-top: 3rem;
  background: rgba(0,8,18,.9);
  border: 1px solid rgba(0,245,255,.1);
  border-radius: 4px;
  padding: 1.5rem;
  position: relative;
  overflow: hidden;
}

.about-arch::before {
  content: 'SYSTEM ARCHITECTURE';
  position: absolute;
  top: 10px; right: 12px;
  font-family: 'Share Tech Mono', monospace;
  font-size: .45rem;
  letter-spacing: .2em;
  color: rgba(0,245,255,.2);
}

.arch-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.arch-row:last-child { margin-bottom: 0; }

.arch-box {
  font-family: 'Share Tech Mono', monospace;
  font-size: .58rem;
  letter-spacing: .08em;
  color: rgba(0,245,255,.5);
  background: rgba(0,245,255,.05);
  border: 1px solid rgba(0,245,255,.15);
  border-radius: 3px;
  padding: 5px 10px;
  white-space: nowrap;
  transition: all .2s;
}
.arch-box:hover { background: rgba(0,245,255,.1); color: #00f5ff; border-color: rgba(0,245,255,.35); }

.arch-arrow {
  font-family: 'Share Tech Mono', monospace;
  font-size: .55rem;
  color: rgba(0,245,255,.2);
  flex-shrink: 0;
}

.arch-box.green {
  color: rgba(127,255,0,.5);
  background: rgba(127,255,0,.04);
  border-color: rgba(127,255,0,.15);
}
.arch-box.green:hover { background: rgba(127,255,0,.1); color: #7fff00; }
`;

const TIMELINE = [
  {
    code: 'MODULE_01',
    title: 'Scene Ingestion',
    desc: 'Accepts images and video up to 4K. Automatically segments into analysis frames using temporal sampling.',
  },
  {
    code: 'MODULE_02',
    title: 'Neural Classification',
    desc: 'A 47-layer convolutional network trained on 2.4M labeled crime scenes identifies crime category with 99.4% confidence.',
  },
  {
    code: 'MODULE_03',
    title: 'Evidence Extraction',
    desc: 'Object detection pipeline isolates weapons, blood patterns, suspects, vehicles, and environmental cues simultaneously.',
  },
  {
    code: 'MODULE_04',
    title: 'Behavioral Mapping',
    desc: 'Pose estimation and trajectory models reconstruct suspect movement and sequence of events from a single frame.',
  },
  {
    code: 'MODULE_05',
    title: 'Intelligence Brief',
    desc: 'A language model synthesizes all findings into a structured forensic report — ready to submit to investigators.',
  },
];

const TAGS = ['Computer Vision', 'Deep Learning', 'NLP', 'Edge AI', 'PyTorch', 'ONNX', 'Real-Time', 'Encrypted'];

export default function About() {
  const tlRefs = useRef([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: .15 }
    );
    tlRefs.current.forEach(el => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{CSS}</style>
      <section className="about-root">
        <div className="about-hdr">
          <div className="about-hdr-label">◈ SECTION_02 // ABOUT THE SYSTEM</div>
          <div className="about-hdr-line" />
        </div>

        <div className="about-grid">
          {/* ── Left ── */}
          <div className="about-mission">
            <div className="about-eyebrow">Mission Statement</div>
            <h2 className="about-title">
              We Built the Eye <br />
              <span className="about-title-hl">Justice Needed.</span>
            </h2>

            <p className="about-body">
              Every crime scene holds truth — encoded in shadows, angles, and artifacts invisible to the exhausted human eye.{' '}
              <em className="about-body-accent">SceneSolver</em> was engineered to read that truth in milliseconds.
            </p>
            <p className="about-body">
              Our system doesn't guess. It processes. It compares against{' '}
              <em className="about-body-accent">2.4 million indexed crime scenes</em>, runs 47-layer neural inference,
              and outputs a ranked evidence map with zero ambiguity.
            </p>
            <p className="about-body">
              Deployed across <em className="about-body-accent">142 jurisdictions</em> in India, SceneSolver has
              helped close cases that went cold — not from lack of clues, but lack of vision.
            </p>

            <div className="about-quote">
              <p className="about-quote-text">
                The best forensic investigator is one that never sleeps, never blinks, and remembers every crime scene
                it has ever processed. That is what we built.
              </p>
              <div className="about-quote-attr">— SceneSolver Engineering Team, 2024</div>
            </div>

            <div className="about-tags">
              {TAGS.map(t => <span key={t} className="about-tag">{t}</span>)}
            </div>
          </div>

          {/* ── Right ── */}
          <div>
            <div className="about-timeline">
              {TIMELINE.map((item, i) => (
                <div
                  key={item.code}
                  className="tl-item"
                  ref={el => tlRefs.current[i] = el}
                  style={{ transitionDelay: `${i * 0.12}s` }}
                >
                  <div className="tl-dot"><div className="tl-dot-inner" /></div>
                  <div className="tl-code">{item.code}</div>
                  <div className="tl-title">{item.title}</div>
                  <div className="tl-desc">{item.desc}</div>
                </div>
              ))}
            </div>

            {/* Architecture minimap */}
            <div className="about-arch">
              {[
                [['INPUT MEDIA'], ['▶'], ['PREPROCESSOR'], ['▶'], ['FRAME SAMPLER']],
                [['CNN ENGINE'], ['▶'], ['OBJECT DETECT'], ['▶'], ['POSE MAPPER']],
                [['CLASSIFIER'], ['▶'], ['EVIDENCE TAGS'], ['▶'], ['BRIEF GEN', 'green']],
              ].map((row, ri) => (
                <div className="arch-row" key={ri}>
                  {row.map(([label, cls], ci) => (
                    label === '▶'
                      ? <span className="arch-arrow" key={ci}>──▶</span>
                      : <div className={`arch-box ${cls || ''}`} key={ci}>{label}</div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}