import React from 'react';

export default function Toast({ toast }) {
  const visible = Boolean(toast?.visible);
  return (
    <div
      id="toast"
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 z-[110] px-4 py-2.5 rounded-full border font-mono-tech text-xs shadow-2xl pointer-events-none transition-all duration-300"
      style={{
        background: 'var(--bg-elevated)',
        borderColor: 'var(--border-strong)',
        color: 'var(--text)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate(-50%, -4px)' : 'translate(-50%, 6px)'
      }}
    >
      {toast?.message}
    </div>
  );
}
