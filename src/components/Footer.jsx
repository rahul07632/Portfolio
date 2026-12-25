import React from 'react';

export default function Footer({ onOpenTerminal, onScrollTop }) {
  return (
    <footer
      className="relative z-10 border-t py-7 px-4 sm:px-6 text-xs font-mono-tech"
      style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <span>© 2026 Rahul Vishwakarma · Katni, MP, India</span>
        <div className="flex items-center gap-2">
          <button
            id="footerTermBtn"
            type="button"
            onClick={onOpenTerminal}
            className="px-3 py-1.5 rounded-xl border hover:opacity-80"
            style={{
              borderColor: 'var(--border)',
              background: 'var(--bg-elevated)',
              color: 'var(--accent)'
            }}
          >
            ~/ Terminal
          </button>
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              onScrollTop();
            }}
            className="px-3 py-1.5 rounded-xl border hover:-translate-y-0.5 transition"
            style={{
              borderColor: 'var(--border)',
              background: 'var(--bg-elevated)',
              color: 'var(--text)'
            }}
          >
            Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
