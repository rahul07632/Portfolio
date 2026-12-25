import React from 'react';
import {
  Volume2,
  ArrowUpRight,
  Terminal,
  FileText,
  Power,
  Zap
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/Icons';
import { SCENES, SKILLS, PERSONAL_INFO } from '../data/portfolioData';

export default function Hero({
  theme,
  isSfxActive,
  activeSceneId,
  scrollPct,
  onSelectScene,
  onPulse,
  onOpenTerminal,
  onOpenResume,
  onReplayIntro,
  onExploreProjects
}) {
  const scenes = SCENES[theme] || SCENES.dark;
  const soundModeText = !isSfxActive
    ? 'Audio Muted'
    : theme === 'dark'
      ? 'Dark Audio: Cyber-Arcade'
      : 'Light Audio: Bubble Pop & Boing';

  const marqueeItems = [...SKILLS, ...SKILLS];

  return (
    <>
      <section
        id="hero"
        className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-12 sm:pt-16 sm:pb-20 scroll-mt-24"
      >
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-5 sm:space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card text-[11px] font-mono-tech">
                <span className="w-2 h-2 rounded-full bg-emerald-400 status-dot shrink-0" />
                <span
                  className="font-semibold"
                  style={{ color: 'var(--accent)' }}
                >
                  FRESHER 2025 · IMMEDIATE JOINER
                </span>
                <span
                  className="hidden sm:inline"
                  style={{ color: 'var(--text-muted)' }}
                >
                  · {PERSONAL_INFO.shortLocation}
                </span>
              </div>

              <div
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-mono-tech"
                style={{
                  borderColor: 'var(--border)',
                  background: 'var(--bg-elevated)',
                  color: 'var(--text-muted)'
                }}
              >
                <Volume2
                  className="w-3.5 h-3.5"
                  style={{ color: 'var(--accent)' }}
                />
                <span id="soundModeText">{soundModeText}</span>
              </div>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.03]">
              Engineering{' '}
              <span className="font-serif-accent gradient-text font-semibold">
                expressive
              </span>
              <br />
              web systems.
            </h1>

            <p
              className="text-sm sm:text-base max-w-xl leading-relaxed"
              style={{ color: 'var(--text-muted)' }}
            >
              I&apos;m{' '}
              <strong style={{ color: 'var(--text)' }}>
                {PERSONAL_INFO.name}
              </strong>{' '}
              — a 2025 B.Tech CSE Fresher building clean React interfaces,
              Node.js &amp; Express APIs, and full-stack web apps with
              scroll-choreographed 3D and tactile audio feedback.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="#showcase"
                onClick={(e) => {
                  e.preventDefault();
                  onExploreProjects();
                }}
                className="accent-btn inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm"
              >
                <span>Explore Live Stage</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                id="heroTermBtn"
                type="button"
                onClick={onOpenTerminal}
                className="glass-card inline-flex items-center gap-2 px-4 py-3 rounded-xl font-mono-tech text-xs font-semibold hover:-translate-y-0.5"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--accent)'
                }}
              >
                <Terminal className="w-4 h-4" />
                <span>Open Terminal</span>
              </button>

              <button
                id="heroResumeBtn"
                type="button"
                onClick={onOpenResume}
                className="glass-card inline-flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm hover:-translate-y-0.5"
              >
                <FileText
                  className="w-4 h-4"
                  style={{ color: 'var(--accent)' }}
                />
                <span>Resume</span>
              </button>

              <button
                id="replayIntroBtn"
                type="button"
                onClick={onReplayIntro}
                className="glass-card p-3 rounded-xl hover:-translate-y-0.5"
                title="Replay Pull-Cord Intro Switch"
                aria-label="Replay Pull-Cord Intro Switch"
              >
                <Power className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              </button>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="glass-card p-3 rounded-xl hover:-translate-y-0.5"
              >
                <GithubIcon className="w-4 h-4" />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="glass-card p-3 rounded-xl hover:-translate-y-0.5"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <div className="glass-card rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span
                  id="sceneLabel"
                  className="font-mono-tech text-[11px] uppercase tracking-wider"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {theme === 'dark' ? 'Dark 3D Scenes (3)' : 'Light 3D Scenes (3)'}
                </span>
                <button
                  id="pulseBtn"
                  type="button"
                  onClick={onPulse}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono-tech font-semibold accent-btn"
                >
                  <Zap className="w-3 h-3" /> Pulse + Bass
                </button>
              </div>

              <div id="sceneButtons" className="grid grid-cols-3 gap-2">
                {scenes.map((scene) => {
                  const active = scene.id === activeSceneId;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      onClick={() => onSelectScene(scene.id)}
                      className={`py-2 px-1.5 rounded-xl text-[11px] font-mono-tech transition border truncate ${
                        active
                          ? 'accent-btn font-semibold border-transparent'
                          : 'hover:opacity-80'
                      }`}
                      style={
                        active
                          ? undefined
                          : {
                              borderColor: 'var(--border)',
                              color: 'var(--text-muted)'
                            }
                      }
                    >
                      {scene.label}
                    </button>
                  );
                })}
              </div>

              <div
                className="flex items-center justify-between text-[10px] font-mono-tech pt-1 border-t"
                style={{
                  borderColor: 'var(--border)',
                  color: 'var(--text-muted)'
                }}
              >
                <span>CAMERA CHOREOGRAPHY</span>
                <span id="camReadout" style={{ color: 'var(--accent)' }}>
                  SCROLL {Math.round(scrollPct * 100)}%
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="glass-card rounded-xl p-3 text-center hover:-translate-y-0.5">
                <div className="text-lg font-bold gradient-text">2025</div>
                <div
                  className="text-[10px] font-mono-tech uppercase"
                  style={{ color: 'var(--text-muted)' }}
                >
                  B.Tech CSE
                </div>
              </div>
              <div className="glass-card rounded-xl p-3 text-center hover:-translate-y-0.5">
                <div className="text-lg font-bold">{SKILLS.length}</div>
                <div
                  className="text-[10px] font-mono-tech uppercase"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Core Skills
                </div>
              </div>
              <div className="glass-card rounded-xl p-3 text-center hover:-translate-y-0.5">
                <div className="text-lg font-bold">3</div>
                <div
                  className="text-[10px] font-mono-tech uppercase"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Live Apps
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Marquee */}
      <div
        className="relative z-10 border-y py-3 overflow-hidden mb-8"
        style={{
          borderColor: 'var(--border)',
          background: 'var(--bg-surface)'
        }}
      >
        <div
          id="techMarquee"
          className="marquee-track font-mono-tech text-xs uppercase tracking-widest gap-8 items-center"
          style={{ color: 'var(--text-muted)' }}
        >
          {marqueeItems.map((s, idx) => (
            <span key={`${s.name}-${idx}`} className="inline-flex items-center gap-3">
              <span>{s.name}</span>
              <span style={{ color: 'var(--accent)' }}>✦</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
