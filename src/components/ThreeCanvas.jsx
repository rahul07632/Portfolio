import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeCanvas({
  theme = 'dark',
  activeSceneId = 'aurora',
  shockTrigger = 0,
  scrollPctRef
}) {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    theme,
    sceneId: activeSceneId,
    shockPower: 0,
    mx: 0,
    my: 0
  });

  useEffect(() => {
    stateRef.current.theme = theme;
    stateRef.current.sceneId = activeSceneId;
    stateRef.current.shockPower = 0.9;
  }, [theme, activeSceneId]);

  useEffect(() => {
    if (shockTrigger > 0) {
      stateRef.current.shockPower = 1.0;
    }
  }, [shockTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      58,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.8, 9.8);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const count = 1350;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const base = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 1.4 + Math.random() * 5.6;
      pos[i * 3] = base[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = base[i * 3 + 1] = (Math.random() - 0.5) * 4.8;
      pos[i * 3 + 2] = base[i * 3 + 2] = Math.sin(a) * r * 0.72;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.06,
      color: 0xe85d3f,
      transparent: true,
      opacity: 0.78
    });
    const points = new THREE.Points(geo, mat);
    scene.add(points);

    const onPointerMove = (e) => {
      stateRef.current.mx = (e.clientX / window.innerWidth) * 2 - 1;
      stateRef.current.my = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = null;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const s = stateRef.current;
      s.shockPower *= 0.93;

      const sp = scrollPctRef?.current ?? 0;

      // Scroll-linked camera choreography
      const targetCamX = Math.sin(sp * Math.PI * 1.4) * 2.2 + s.mx * 0.4;
      const targetCamY = 0.8 + (sp - 0.5) * 2.6 + s.my * 0.25;
      const targetCamZ = 9.8 - sp * 2.6;
      camera.position.x += (targetCamX - camera.position.x) * 0.05;
      camera.position.y += (targetCamY - camera.position.y) * 0.05;
      camera.position.z += (targetCamZ - camera.position.z) * 0.05;
      camera.lookAt(0, 0, 0);

      const targetColor =
        s.theme === 'dark'
          ? s.sceneId === 'helix'
            ? 0x60a5fa
            : s.sceneId === 'nebula'
              ? 0xc084fc
              : 0xe85d3f
          : s.sceneId === 'rings'
            ? 0xd97706
            : s.sceneId === 'prism'
              ? 0x2a9d8f
              : 0xd94e28;

      mat.color.lerp(new THREE.Color(targetColor), 0.08);
      mat.opacity = s.theme === 'dark' ? 0.78 : 0.5;

      const arr = geo.attributes.position.array;
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const bx = base[i3];
        const by = base[i3 + 1];
        const bz = base[i3 + 2];
        let x = bx;
        let y = by;
        let z = bz;

        if (s.sceneId === 'helix') {
          const ang = by * 1.4 + t * 0.9 + (i % 2) * Math.PI;
          x = Math.cos(ang) * 2.6 + bx * 0.16;
          z = Math.sin(ang) * 2.6;
        } else if (s.sceneId === 'nebula') {
          const r = Math.hypot(bx, bz);
          const ang = Math.atan2(bz, bx) + r * 0.45 + t * 0.25;
          x = Math.cos(ang) * r;
          z = Math.sin(ang) * r;
          y = by * 0.6 + Math.sin(r * 1.5 - t) * 0.4;
        } else if (s.sceneId === 'rings') {
          const ring = i % 3;
          const rad = 2.0 + ring * 1.35;
          const ang = (i / count) * Math.PI * 16 + t * (0.3 + ring * 0.1);
          x = Math.cos(ang) * rad;
          z = Math.sin(ang) * rad;
          y = Math.sin(ang * 2 + t) * 0.4 * (ring - 1);
        } else if (s.sceneId === 'prism') {
          x = bx * 0.8 + Math.sin(t + i * 0.01) * 0.25;
          y = Math.sin(bx + t) * Math.cos(bz + t) * 2.1;
          z = bz * 0.8;
        } else if (s.sceneId === 'silkwave') {
          y = Math.sin(bx * 0.8 + t * 1.2) * 0.65 + Math.cos(bz * 0.7 + t) * 0.55;
        } else {
          y =
            by * 0.6 +
            Math.sin(bx * 0.7 + t * 1.1) * 0.8 +
            Math.cos(bz * 0.55 + t * 0.8) * 0.55;
        }

        if (s.shockPower > 0.02) {
          const d = Math.hypot(x, y, z) || 1;
          x += (x / d) * s.shockPower * 2.2;
          y += (y / d) * s.shockPower * 2.2;
          z += (z / d) * s.shockPower * 2.2;
        }

        arr[i3] += (x - arr[i3]) * 0.12;
        arr[i3 + 1] += (y - arr[i3 + 1]) * 0.12;
        arr[i3 + 2] += (z - arr[i3 + 2]) * 0.12;
      }

      geo.attributes.position.needsUpdate = true;
      points.rotation.y = t * 0.07 + sp * 0.9;
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, [scrollPctRef]);

  return <canvas id="three-bg" ref={canvasRef} aria-hidden="true" />;
}
