import React, { useRef } from 'react';
import { Power } from 'lucide-react';
import { getAudioContext, playSwitchSound, playPulseBoom, isSfxMuted } from '../utils/sfx';

export default function IntroCurtain({ isOpen, onClose, onPulse }) {
  const lineRef = useRef(null);
  const draggingRef = useRef(false);
  const startYRef = useRef(0);

  const openCurtain = (sound = true) => {
    if (sound) playSwitchSound();
    onClose();
    if (onPulse) onPulse();
    if (sound) {
      setTimeout(() => {
        if (!isSfxMuted()) playPulseBoom();
      }, 180);
    }
  };

  const handlePointerDown = (e) => {
    draggingRef.current = true;
    startYRef.current = e.clientY;
    getAudioContext();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current || !lineRef.current) return;
    const pull = Math.max(0, Math.min(95, e.clientY - startYRef.current));
    lineRef.current.style.height = `${110 + pull}px`;
  };

  const handlePointerUp = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (lineRef.current) lineRef.current.style.height = '110px';
    openCurtain(true);
  };

  return (
    <div
      id="introCurtain"
      role="dialog"
      aria-label="Enter Portfolio"
      className={isOpen ? '' : 'open'}
    >
      <button
        id="skipIntroBtn"
        type="button"
        onClick={() => openCurtain(false)}
        className="absolute top-5 right-5 px-3 py-1.5 rounded-full border border-white/15 bg-white/5 text-[11px] font-mono-tech text-white/70 hover:text-white hover:border-white/35 transition"
      >
        Skip →
      </button>

      <div className="text-center px-6 -mt-6">
        <div className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#e85d3f] mb-2">
          Rahul Vishwakarma · Studio v3 Max Power
        </div>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
          Pull to ignite{' '}
          <span className="font-serif-accent text-[#e85d3f]">
            sound, 3D &amp; shell.
          </span>
        </h2>
      </div>

      <div className="flex flex-col items-center mt-2">
        <div id="cordLine" ref={lineRef} className="cord-line" />
        <button
          id="cordHandle"
          type="button"
          className="cord-handle"
          aria-label="Pull or click switch to enter portfolio"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <Power className="w-6 h-6 text-white" />
        </button>
        <p className="font-mono-tech text-[11px] text-white/55 mt-5 tracking-wider uppercase">
          Click or Drag · Unlocks Theme-Adaptive SFX
        </p>
      </div>
    </div>
  );
}
