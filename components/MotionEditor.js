'use client';

import { useEffect, useRef, useState } from 'react';
import { LuPause, LuPlay } from 'react-icons/lu';
import { useInView, useReducedMotion } from './hooks';

// A 12 second motion graphic in four 3 second scenes. Every CSS animation in
// here lasts exactly DURATION, so the picture, the clips and the playhead share
// one clock and the timeline can be scrubbed.
const DURATION = 12000;
const FPS = 24;
const SCENES = ['Cut', 'Keyframe', 'Animate', 'Export'];
const KEYFRAMES = [2, 8, 13, 27, 34, 46, 52, 63, 72, 78, 90, 96];

const CURVE = 'M170 560 C 560 560, 620 190, 1110 190';
const ORBIT = 'M230 360 A 410 120 0 0 1 1050 360 A 410 120 0 0 1 230 360';
const STARS = [
  [120, 120, 5], [300, 610, 4], [420, 90, 3], [905, 110, 4], [1120, 170, 6],
  [1180, 560, 4], [960, 640, 3], [70, 430, 3], [610, 60, 3], [1010, 250, 3],
];
const RAYS = [0, 45, 90, 135, 180, 225, 270, 315];

const WAVE = Array.from({ length: 120 }, (_, i) => {
  const h = Math.round(6 + 30 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.33)));
  return `M${i * 10 + 5} ${20 - h / 2}v${h}`;
}).join('');

/** Starts scene `n` three seconds after the one before it. */
const at = (n) => ({ '--s': `${n * 3 - 12}s` });

function timecode(ms) {
  const frames = Math.floor((ms / 1000) * FPS);
  const two = (n) => String(n).padStart(2, '0');
  return `00:${two(Math.floor(frames / FPS))}:${two(frames % FPS)}`;
}

function Picture() {
  return (
    <svg className="mg" viewBox="0 0 1280 720" role="img" aria-label="Motion graphic: cut, keyframe, animate, export">
      <defs>
        <clipPath id="mg-top">
          <rect width="1280" height="368" />
        </clipPath>
        <clipPath id="mg-bottom">
          <rect y="368" width="1280" height="352" />
        </clipPath>
        <clipPath id="mg-planet">
          <circle cx="640" cy="360" r="165" />
        </clipPath>
      </defs>

      {/* 1. Two halves meet to make the word, then a blade slices them apart */}
      <g className="k mg-scene" style={at(0)}>
        <rect width="1280" height="720" fill="#ffc72c" />
        <g clipPath="url(#mg-top)">
          <text className="k mg-type cut-top" x="640" y="530" fontSize="470" textAnchor="middle">CUT</text>
        </g>
        <g clipPath="url(#mg-bottom)">
          <text className="k mg-type cut-bottom" x="640" y="530" fontSize="470" textAnchor="middle">CUT</text>
        </g>
        <rect className="k cut-blade" y="363" width="1280" height="10" fill="#161616" />
      </g>

      {/* 2. A ball eases along a curve between two keyframes */}
      <g className="k mg-scene" style={at(1)}>
        <rect width="1280" height="720" fill="#f6f3ec" />
        <path d="M0 190H1280M0 375H1280M0 560H1280M170 0V720M640 0V720M1110 0V720" stroke="#d9d3c7" strokeWidth="3" />
        <g className="k pop" style={{ '--o': '0.25s' }}>
          <path d="M170 560H480M1110 190H800" stroke="#6b675f" strokeWidth="5" strokeDasharray="14 12" />
          <circle cx="480" cy="560" r="13" fill="#6b675f" />
          <circle cx="800" cy="190" r="13" fill="#6b675f" />
        </g>
        <path className="k draw" d={CURVE} pathLength="1" fill="none" stroke="#161616" strokeWidth="12" />
        <rect className="k spin-in" x="142" y="532" width="56" height="56" fill="#ffc72c" stroke="#161616" strokeWidth="8" />
        <rect className="k spin-in" style={{ '--o': '0.15s' }} x="1082" y="162" width="56" height="56" fill="#ffc72c" stroke="#161616" strokeWidth="8" />
        <circle className="k ride" r="44" fill="#161616" style={{ offsetPath: `path('${CURVE}')` }} />
        <text className="k mg-type rise-in" x="1110" y="660" fontSize="92" textAnchor="end">EASE IN, EASE OUT</text>
      </g>

      {/* 3. A planet with a moon that passes behind it, then in front */}
      <g className="k mg-scene mg-still" style={at(2)}>
        <rect width="1280" height="720" fill="#161616" />
        {STARS.map(([x, y, r], i) => (
          <circle key={i} className="k twinkle" style={{ '--o': `${(i % 5) * 0.12}s` }} cx={x} cy={y} r={r} fill="#f6f3ec" />
        ))}
        <g transform="rotate(-12 640 360)">
          <path className="k draw" d={ORBIT} pathLength="1" fill="none" stroke="#6b675f" strokeWidth="5" />
          <circle className="k orbit" r="34" fill="#f6f3ec" style={{ offsetPath: `path('${ORBIT}')` }} />
          <g className="k planet">
            <circle cx="640" cy="360" r="165" fill="#ffc72c" />
            <g clipPath="url(#mg-planet)" fill="#ffe08a">
              <rect className="k drift" x="380" y="258" width="520" height="34" rx="17" />
              <rect className="k drift" x="440" y="340" width="520" height="52" rx="26" />
              <rect className="k drift" x="360" y="440" width="420" height="26" rx="13" />
              <circle cx="735" cy="395" r="215" fill="none" stroke="#161616" strokeOpacity=".22" strokeWidth="90" />
            </g>
          </g>
          <path className="k draw" pathLength="1" d="M1050 360 A 410 120 0 0 1 230 360" fill="none" stroke="#f6f3ec" strokeWidth="5" />
          <circle className="k orbit front" r="34" fill="#f6f3ec" style={{ offsetPath: `path('${ORBIT}')` }} />
        </g>
        <text className="k mg-type rise-in" x="70" y="660" fontSize="92" textAnchor="start" fill="#f6f3ec">ANIMATE</text>
      </g>

      {/* 4. The render bar fills, then the play button lands */}
      <g className="k mg-scene" style={at(3)}>
        <rect width="1280" height="720" fill="#ffe08a" />
        <g className="k export-bar">
          <text className="k mg-type rise-in" x="640" y="370" fontSize="250" textAnchor="middle">EXPORT</text>
          <rect x="250" y="450" width="780" height="76" rx="38" fill="#fff" stroke="#161616" strokeWidth="9" />
          <rect className="k fill" x="266" y="466" width="748" height="44" rx="22" fill="#161616" />
        </g>
        <g className="k land">
          {RAYS.map((r) => (
            <path key={r} className="k ray" d="M640 150V90" transform={`rotate(${r} 640 360)`} stroke="#161616" strokeWidth="14" strokeLinecap="round" />
          ))}
          <circle cx="652" cy="372" r="150" fill="#161616" />
          <circle cx="640" cy="360" r="150" fill="#ffc72c" stroke="#161616" strokeWidth="10" />
          <path d="M602 290 L722 360 L602 430 Z" fill="#161616" stroke="#161616" strokeWidth="16" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  );
}

export default function MotionEditor() {
  const root = useRef(null);
  const head = useRef(null);
  const code = useRef(null);
  const range = useRef(null);
  const [playing, setPlaying] = useState(true);
  const inView = useInView(root, { threshold: 0.2 });
  const reduced = useReducedMotion();
  const active = playing && inView && !reduced;

  const show = (ms) => {
    if (code.current) code.current.textContent = timecode(ms);
    if (range.current) range.current.value = ms;
  };

  useEffect(() => {
    if (!active) return;
    let raf;
    const tick = () => {
      const clock = head.current?.getAnimations()[0];
      if (clock) show(Number(clock.currentTime || 0) % DURATION);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  const seek = (ms) => {
    root.current.getAnimations({ subtree: true }).forEach((a) => {
      if (a.effect.getTiming().duration === DURATION) a.currentTime = ms;
    });
    show(ms);
  };

  return (
    <div ref={root} className="editor" data-active={active}>
      <div className="editor-bar">
        <span className="editor-dots" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <span>Motion graphics</span>
        <span ref={code} className="editor-code" aria-hidden>
          00:00:00
        </span>
      </div>

      <div className="editor-main">
        <div className="editor-screen">
          <Picture />
        </div>
        <div className="editor-side">
          <p>What I do here</p>
          <ul>
            <li>Video editing</li>
            <li>Motion graphics</li>
            <li>Promo videos</li>
          </ul>
          <button type="button" className="btn editor-toggle" onClick={() => setPlaying((p) => !p)}>
            {playing ? <LuPause aria-hidden /> : <LuPlay aria-hidden />}
            {playing ? 'Pause' : 'Play'}
          </button>
        </div>
      </div>

      <div className="tracks">
        <div className="track-names" aria-hidden>
          <span>V2</span>
          <span>V1</span>
          <span>A1</span>
        </div>
        <div className="track-area">
          <div className="track track-keys" aria-hidden>
            {KEYFRAMES.map((x) => (
              <i key={x} style={{ left: `${x}%` }} />
            ))}
          </div>
          <div className="track track-clips" aria-hidden>
            {SCENES.map((name, i) => (
              <span key={name} className="k clip-on" style={at(i)}>
                {name}
              </span>
            ))}
          </div>
          <div className="track track-audio" aria-hidden>
            <svg viewBox="0 0 1200 40" preserveAspectRatio="none">
              <path d={WAVE} />
            </svg>
          </div>
          <div ref={head} className="k playhead" style={{ '--s': '0s' }} aria-hidden />
          <input
            ref={range}
            className="scrub"
            type="range"
            min="0"
            max={DURATION - 1}
            step="1"
            defaultValue="0"
            aria-label="Scrub the motion graphic"
            onInput={(e) => seek(Number(e.currentTarget.value))}
          />
        </div>
      </div>
    </div>
  );
}
