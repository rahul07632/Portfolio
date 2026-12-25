import React from 'react';

export default function ScrollProgress({ progress = 0 }) {
  return (
    <div
      id="scroll-progress"
      style={{ width: `${Math.max(0, Math.min(100, progress * 100))}%` }}
      aria-hidden="true"
    />
  );
}
