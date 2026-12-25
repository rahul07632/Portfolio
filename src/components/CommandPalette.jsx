import React, { useEffect, useRef, useState } from 'react';
import { Search } from 'lucide-react';

export default function CommandPalette({ isOpen, commands, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      const timer = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();
  const filtered = commands.filter(
    (c) =>
      c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
  );

  return (
    <div
      id="cmdModal"
      onClick={(e) => {
        if (e.target.id === 'cmdModal') onClose();
      }}
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-3 bg-black/70 backdrop-blur-sm"
    >
      <div
        className="w-full max-w-lg rounded-2xl border overflow-hidden shadow-2xl"
        style={{
          borderColor: 'var(--border)',
          background: 'var(--bg-elevated)'
        }}
      >
        <div
          className="flex items-center gap-2 px-4 py-3 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <Search className="w-4 h-4" style={{ color: 'var(--accent)' }} />
          <input
            id="cmdInput"
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, terminal, case study, theme..."
            className="w-full bg-transparent text-sm focus:outline-none"
          />
          <kbd
            className="text-[10px] font-mono-tech px-1.5 py-0.5 rounded border"
            style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
          >
            ESC
          </kbd>
        </div>

        <div id="cmdResults" className="max-h-72 overflow-y-auto p-2 space-y-1">
          {filtered.length ? (
            filtered.map((cmd) => (
              <button
                key={cmd.label}
                type="button"
                onClick={() => {
                  onClose();
                  cmd.run();
                }}
                className="w-full px-3 py-2.5 rounded-xl text-left flex items-center justify-between hover:bg-white/5 transition"
              >
                <span className="text-sm">{cmd.label}</span>
                <span
                  className="text-[10px] font-mono-tech px-2 py-0.5 rounded border"
                  style={{
                    borderColor: 'var(--border)',
                    color: 'var(--text-muted)'
                  }}
                >
                  {cmd.group}
                </span>
              </button>
            ))
          ) : (
            <div
              className="p-4 text-center text-xs font-mono-tech"
              style={{ color: 'var(--text-muted)' }}
            >
              No matching command
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
