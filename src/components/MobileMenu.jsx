import React, { useEffect, useRef, useState } from 'react';
import { X, ArrowUpRight, Compass, Sparkles, Contrast } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';
import { playHoverSound, playClickSound } from '../utils/sfx';

export default function MobileMenu({
  isOpen,
  activeSection,
  onClose,
  onNavigate,
  onStartTour,
  onPulse,
  onToggleTheme,
  onOpenTerminal,
  onOpenResume
}) {
  const menuRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const found = NAV_ITEMS.findIndex((item) => item.id === activeSection);
    setActiveIdx(found >= 0 ? found : 0);
  }, [isOpen, activeSection]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((prev) => {
          const next = (prev + 1) % NAV_ITEMS.length;
          playHoverSound();
          return next;
        });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((prev) => {
          const next = (prev - 1 + NAV_ITEMS.length) % NAV_ITEMS.length;
          playHoverSound();
          return next;
        });
      } else if (e.key === 'Enter') {
        const target = NAV_ITEMS[activeIdx];
        if (target) {
          e.preventDefault();
          playClickSound();
          onClose();
          onNavigate(target.id);
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIdx, onClose, onNavigate]);

  const handlePointerMove = (e) => {
    const el = menuRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--menu-mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--menu-my', `${e.clientY - rect.top}px`);
  };

  const hintText =
    NAV_ITEMS[activeIdx]?.hint || 'Select a chapter or use ↑ ↓ arrows';

  return (
    <div
      id="mobileMenu"
      ref={menuRef}
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      aria-hidden={!isOpen}
      onPointerMove={handlePointerMove}
      className={`fixed inset-0 z-50 flex flex-col justify-between p-5 sm:p-7 ${
        isOpen ? 'is-open' : ''
      }`}
    >
      <div id="mobileMenuSpotlight" />

      <div className="relative z-10 flex items-center justify-between max-w-2xl w-full mx-auto">
        <div className="flex items-center gap-2.5">
          <span
            className="w-2 h-2 rounded-full status-dot"
            style={{ background: 'var(--accent)' }}
          />
          <span
            className="font-mono-tech text-xs uppercase tracking-[0.22em]"
            style={{ color: 'var(--accent)' }}
          >
            Navigation
          </span>
          <span
            className="hidden sm:inline font-mono-tech text-[10px] px-2 py-0.5 rounded border"
            style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
          >
            ↑ ↓ · Enter · Esc
          </span>
        </div>
        <button
          id="closeMobileMenu"
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="p-2.5 rounded-xl border transition hover:rotate-90 hover:scale-105 active:scale-95"
          style={{
            borderColor: 'var(--border)',
            background: 'var(--bg-elevated)'
          }}
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav
        id="mobileMenuList"
        className="relative z-10 flex flex-col gap-2.5 sm:gap-3 my-auto max-w-2xl w-full mx-auto py-4"
      >
        {NAV_ITEMS.map((item, idx) => {
          const isCurrent = item.id === activeSection;
          const isActive = idx === activeIdx;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              data-mob-sec={item.id}
              onPointerEnter={() => {
                setActiveIdx(idx);
                playHoverSound();
              }}
              onFocus={() => setActiveIdx(idx)}
              onClick={(e) => {
                e.preventDefault();
                playClickSound();
                onClose();
                onNavigate(item.id);
              }}
              className={`mobile-link py-3.5 px-4 sm:px-5 rounded-2xl ${
                isActive ? 'is-active' : ''
              } ${isCurrent ? 'is-current' : ''}`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <span className="mob-num font-mono-tech text-xs font-semibold">
                    {item.num}
                  </span>
                  <span className="text-xl sm:text-2xl font-bold tracking-tight">
                    {item.label}
                  </span>
                  <span className="mob-live-dot w-1.5 h-1.5 rounded-full bg-emerald-400 status-dot" />
                </div>
                <p className="mob-sub text-[11px] sm:text-xs font-mono-tech mt-0.5 truncate">
                  {item.hint}
                </p>
              </div>
              <ArrowUpRight className="mob-arrow w-5 h-5 shrink-0" />
            </a>
          );
        })}
      </nav>

      <div className="mob-footer-bar relative z-10 max-w-2xl w-full mx-auto space-y-2.5">
        <div className="flex items-center justify-between gap-2 px-1">
          <span
            id="mobileMenuHint"
            className="font-mono-tech text-[11px] truncate"
            style={{ color: 'var(--text-muted)' }}
          >
            {hintText}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <button
            id="mobileTourBtn"
            type="button"
            onClick={() => {
              onClose();
              setTimeout(() => onStartTour(), 260);
            }}
            className="mob-action-chip py-2.5 rounded-xl font-mono-tech text-[11px] border flex items-center justify-center gap-1.5"
            style={{
              borderColor: 'var(--border)',
              background: 'var(--bg-elevated)',
              color: 'var(--text)'
            }}
          >
            <Compass className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
            <span>Auto Tour</span>
          </button>

          <button
            id="mobilePulseBtn"
            type="button"
            onClick={() => {
              onPulse();
              onClose();
            }}
            className="mob-action-chip py-2.5 rounded-xl font-mono-tech text-[11px] border flex items-center justify-center gap-1.5"
            style={{
              borderColor: 'var(--border)',
              background: 'var(--bg-elevated)',
              color: 'var(--text)'
            }}
          >
            <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
            <span>Pulse 3D</span>
          </button>

          <button
            id="mobileThemeBtn"
            type="button"
            onClick={(e) => onToggleTheme(e)}
            className="mob-action-chip py-2.5 rounded-xl font-mono-tech text-[11px] border flex items-center justify-center gap-1.5"
            style={{
              borderColor: 'var(--border)',
              background: 'var(--bg-elevated)',
              color: 'var(--text)'
            }}
          >
            <Contrast className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
            <span>Theme</span>
          </button>
        </div>

        <div className="flex gap-2">
          <button
            id="mobileTermBtn"
            type="button"
            onClick={() => {
              onClose();
              onOpenTerminal();
            }}
            className="mob-action-chip flex-1 py-3 rounded-xl font-mono-tech text-xs border"
            style={{
              borderColor: 'var(--border-strong)',
              color: 'var(--accent)',
              background: 'var(--accent-soft)'
            }}
          >
            ~/ Terminal
          </button>
          <button
            id="mobileResumeBtn"
            type="button"
            onClick={() => {
              onClose();
              onOpenResume();
            }}
            className="mob-action-chip flex-1 py-3 rounded-xl font-mono-tech text-xs font-semibold accent-btn"
          >
            Resume
          </button>
        </div>
      </div>
    </div>
  );
}
