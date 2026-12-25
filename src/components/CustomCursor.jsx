import React, { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    let tx = -100;
    let ty = -100;
    let rx = -100;
    let ry = -100;
    let rafId = null;

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      tx = e.clientX;
      ty = e.clientY;
      ring.style.opacity = '1';
      dot.style.opacity = '1';
      dot.style.left = `${tx}px`;
      dot.style.top = `${ty}px`;
      const hit =
        e.target &&
        e.target.closest &&
        e.target.closest('button, a, input, textarea, [role="button"]');
      ring.classList.toggle('hovered', Boolean(hit));
    };

    const onLeave = () => {
      ring.style.opacity = '0';
      dot.style.opacity = '0';
    };

    const loop = () => {
      rx += (tx - rx) * 0.16;
      ry += (ty - ry) * 0.16;
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div id="cursorRing" ref={ringRef} aria-hidden="true" />
      <div id="cursorDot" ref={dotRef} aria-hidden="true" />
    </>
  );
}
