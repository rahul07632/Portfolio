import React from 'react';
import { Terminal, Search, Compass, Sun, Moon, Menu } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

export default function Navbar({
  theme,
  activeSection,
  isSfxActive,
  isTouring,
  onNavigate,
  onOpenTerminal,
  onToggleSfx,
  onOpenCommandPalette,
  onToggleTour,
  onToggleTheme,
  onOpenMobileMenu
}) {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 border-b backdrop-blur-2xl"
      style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
    >
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('hero');
          }}
          className="flex items-center gap-2.5 min-w-0 group"
        >
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center font-mono-tech font-bold text-sm shrink-0 border transition-transform group-hover:rotate-6 group-hover:scale-105"
            style={{
              background: 'var(--accent-soft)',
              borderColor: 'var(--border-strong)',
              color: 'var(--accent)'
            }}
          >
            {PERSONAL_INFO.initials}
          </div>
          <div className="leading-tight min-w-0">
            <div className="font-bold text-sm truncate">{PERSONAL_INFO.name}</div>
            <div
              className="font-mono-tech text-[10px] uppercase tracking-wider truncate"
              style={{ color: 'var(--accent)' }}
            >
              {PERSONAL_INFO.tagline}
            </div>
          </div>
        </a>

        <nav
          className="hidden lg:flex items-center gap-1 p-1 rounded-xl border"
          style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
          aria-label="Primary"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                data-nav={item.id}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className={`nav-pill px-3 py-1.5 rounded-lg text-xs font-mono-tech border border-transparent ${
                  active ? 'active' : ''
                }`}
                style={active ? undefined : { color: 'var(--text-muted)' }}
              >
                {item.num} {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            id="termBtn"
            type="button"
            onClick={onOpenTerminal}
            title="Open Developer Terminal (~)"
            className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg border text-[11px] font-mono-tech transition hover:scale-105"
            style={{
              borderColor: 'var(--border-strong)',
              background: 'var(--accent-soft)',
              color: 'var(--accent)'
            }}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">~/</span>
          </button>

          <button
            id="sfxBtn"
            type="button"
            onClick={onToggleSfx}
            title="Toggle Theme-Adaptive SFX"
            className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg border text-[11px] font-mono-tech transition hover:scale-105"
            style={{
              borderColor: 'var(--border)',
              background: 'var(--bg-elevated)',
              color: 'var(--text)'
            }}
          >
            <span
              id="eqBars"
              className={`eq-bars ${isSfxActive ? '' : 'eq-paused'}`}
            >
              <span className="eq-bar" />
              <span className="eq-bar" />
              <span className="eq-bar" />
            </span>
            <span id="sfxLabel" className="hidden sm:inline">
              {isSfxActive ? 'SFX' : 'Muted'}
            </span>
          </button>

          <button
            id="cmdBtn"
            type="button"
            onClick={onOpenCommandPalette}
            title="Quick Jump (Ctrl+K)"
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-2 rounded-lg border text-[11px] font-mono-tech transition hover:opacity-80"
            style={{
              borderColor: 'var(--border)',
              background: 'var(--bg-elevated)',
              color: 'var(--text-muted)'
            }}
          >
            <Search className="w-3.5 h-3.5" />
            <kbd className="text-[10px]">⌘K</kbd>
          </button>

          <button
            id="tourBtn"
            type="button"
            onClick={onToggleTour}
            aria-pressed={isTouring}
            title="Opt-in Auto Tour"
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-2 rounded-lg border text-[11px] font-mono-tech transition hover:opacity-80"
            style={
              isTouring
                ? {
                    borderColor: 'var(--accent)',
                    background: 'var(--accent-soft)',
                    color: 'var(--accent)'
                  }
                : {
                    borderColor: 'var(--border)',
                    background: 'var(--bg-elevated)',
                    color: 'var(--text-muted)'
                  }
            }
          >
            <Compass className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
            <span id="tourLabel" className="hidden xl:inline">
              {isTouring ? 'Stop' : 'Tour'}
            </span>
          </button>

          <button
            id="themeBtn"
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle Theme"
            title="Switch Theme & Sound Character"
            className="p-2 rounded-lg border transition hover:scale-105"
            style={{
              borderColor: 'var(--border)',
              background: 'var(--bg-elevated)',
              color: 'var(--text)'
            }}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <button
            id="mobileMenuBtn"
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open menu"
            className="lg:hidden p-2 rounded-lg border"
            style={{
              borderColor: 'var(--border)',
              background: 'var(--bg-elevated)'
            }}
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
