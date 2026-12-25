/**
 * Theme-Adaptive Interactive Sound Effects (SFX) Engine (Web Audio API)
 * - 100% synthesized in real-time (0 KB audio files, 0ms lag)
 * - Dark Mode: Cyber-Arcade laser blips & power dings
 * - Light Mode: Cartoon bubble pop & spring boing
 * - Pull-cord clack, pulse sub-bass boom & terminal beep
 */

let sfxCtx = null;
let lastHoverTime = 0;
let sfxMuted = false;
let activeTheme = 'dark';
let bubbleStep = 0;

const LIGHT_SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
const DARK_CYBER_FREQS = [440, 554, 659, 880, 987, 1174];

try {
  if (typeof window !== 'undefined') {
    sfxMuted = localStorage.getItem('rv_sfx_muted') === 'true';
  }
} catch {}

const listeners = new Set();

function notifyListeners() {
  listeners.forEach((fn) => {
    try {
      fn(!sfxMuted);
    } catch {}
  });
}

export function subscribeSfxState(fn) {
  listeners.add(fn);
  fn(!sfxMuted);
  return () => listeners.delete(fn);
}

export function setSfxTheme(theme) {
  if (theme === 'dark' || theme === 'light') {
    activeTheme = theme;
  }
}

export function setSfxMuted(muted) {
  sfxMuted = Boolean(muted);
  try {
    localStorage.setItem('rv_sfx_muted', sfxMuted ? 'true' : 'false');
  } catch {}
  notifyListeners();
  if (!sfxMuted) {
    playClickSound();
  }
}

export function toggleSfx() {
  setSfxMuted(!sfxMuted);
}

export function isSfxMuted() {
  return sfxMuted;
}

export function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!sfxCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      sfxCtx = new AudioContextClass();
    }
  }
  if (sfxCtx && sfxCtx.state === 'suspended') {
    sfxCtx.resume().catch(() => {});
  }
  return sfxCtx;
}

export function playSwitchSound() {
  if (sfxMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const t = ctx.currentTime;

  const snap = ctx.createOscillator();
  const snapGain = ctx.createGain();
  snap.type = 'triangle';
  snap.frequency.setValueAtTime(2400, t);
  snap.frequency.exponentialRampToValueAtTime(300, t + 0.022);
  snapGain.gain.setValueAtTime(0.001, t);
  snapGain.gain.linearRampToValueAtTime(0.14, t + 0.003);
  snapGain.gain.exponentialRampToValueAtTime(0.001, t + 0.045);

  const thump = ctx.createOscillator();
  const thumpGain = ctx.createGain();
  thump.type = 'square';
  thump.frequency.setValueAtTime(180, t + 0.015);
  thump.frequency.exponentialRampToValueAtTime(65, t + 0.08);
  thumpGain.gain.setValueAtTime(0.001, t + 0.015);
  thumpGain.gain.linearRampToValueAtTime(0.11, t + 0.022);
  thumpGain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);

  snap.connect(snapGain);
  snapGain.connect(ctx.destination);
  thump.connect(thumpGain);
  thumpGain.connect(ctx.destination);

  snap.start(t);
  snap.stop(t + 0.05);
  thump.start(t + 0.015);
  thump.stop(t + 0.11);
}

export function playHoverSound() {
  if (sfxMuted) return;
  const now = Date.now();
  if (now - lastHoverTime < 65) return;
  lastHoverTime = now;

  const ctx = getAudioContext();
  if (!ctx) return;
  const t = ctx.currentTime;

  if (activeTheme === 'dark') {
    const freq = DARK_CYBER_FREQS[bubbleStep++ % DARK_CYBER_FREQS.length];
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq * 1.4, t);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.7, t + 0.035);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, t);
    filter.Q.setValueAtTime(4.0, t);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.04, t + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.042);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(t);
    osc.stop(t + 0.046);
  } else {
    const freq = LIGHT_SCALE[bubbleStep++ % LIGHT_SCALE.length];
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 0.85, t);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.38, t + 0.036);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.055, t + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.048);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(t);
    osc.stop(t + 0.052);
  }
}

export function playClickSound() {
  if (sfxMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const t = ctx.currentTime;

  if (activeTheme === 'dark') {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'square';
    osc1.frequency.setValueAtTime(880, t);
    osc1.frequency.setValueAtTime(1320, t + 0.03);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(440, t);
    osc2.frequency.setValueAtTime(660, t + 0.03);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.065, t + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.125);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(t);
    osc1.stop(t + 0.13);
    osc2.start(t);
    osc2.stop(t + 0.13);
  } else {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, t);
    osc.frequency.exponentialRampToValueAtTime(920, t + 0.06);
    osc.frequency.linearRampToValueAtTime(610, t + 0.095);
    osc.frequency.linearRampToValueAtTime(830, t + 0.135);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.09, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.17);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(t);
    osc.stop(t + 0.18);
  }
}

export function playThemeSwitchSound(newTheme) {
  if (sfxMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const t = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  if (newTheme === 'dark') {
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(740, t);
    osc.frequency.exponentialRampToValueAtTime(190, t + 0.22);
    gain.gain.setValueAtTime(0.055, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
  } else {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(392, t);
    osc.frequency.exponentialRampToValueAtTime(980, t + 0.22);
    gain.gain.setValueAtTime(0.068, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
  }

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(t);
  osc.stop(t + 0.26);
}

export function playPulseBoom() {
  if (sfxMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const t = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(155, t);
  osc.frequency.exponentialRampToValueAtTime(36, t + 0.42);
  gain.gain.setValueAtTime(0.001, t);
  gain.gain.linearRampToValueAtTime(0.24, t + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.48);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(t);
  osc.stop(t + 0.5);
}

export function playTermBeep() {
  if (sfxMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const t = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'square';
  osc.frequency.setValueAtTime(620, t);
  gain.gain.setValueAtTime(0.025, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.035);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(t);
  osc.stop(t + 0.04);
}

export function attachGlobalSfxListeners() {
  if (typeof window === 'undefined') return () => {};

  const interactiveSelector =
    'button, a, [role="button"], input, textarea, .glass-card';

  const handleMouseOver = (e) => {
    if (e.target?.closest?.(interactiveSelector)) {
      playHoverSound();
    }
  };

  const handleMouseDown = (e) => {
    if (e.target?.closest?.(interactiveSelector)) {
      playClickSound();
    }
  };

  document.addEventListener('mouseover', handleMouseOver, { passive: true });
  document.addEventListener('mousedown', handleMouseDown, { passive: true });

  return () => {
    document.removeEventListener('mouseover', handleMouseOver);
    document.removeEventListener('mousedown', handleMouseDown);
  };
}
