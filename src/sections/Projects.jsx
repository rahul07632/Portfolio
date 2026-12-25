import React, { useEffect, useState } from 'react';
import { Play, RefreshCw, ExternalLink, Lock } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

const VIEWPORTS = [
  { id: 'desktop', label: 'Desktop', maxWidth: '100%' },
  { id: 'tablet', label: 'Tablet', maxWidth: '680px' },
  { id: 'mobile', label: 'Mobile', maxWidth: '375px' }
];

export default function Projects({ onOpenCaseStudy, onShowToast }) {
  const [activeId, setActiveId] = useState(PROJECTS[0].id);
  const [viewport, setViewport] = useState('desktop');
  const [loading, setLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  const active = PROJECTS.find((p) => p.id === activeId) || PROJECTS[0];
  const vpConfig = VIEWPORTS.find((v) => v.id === viewport) || VIEWPORTS[0];

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, [activeId, reloadKey]);

  const handleSelectProject = (id) => {
    if (id !== activeId) {
      setActiveId(id);
    }
  };

  const handleReload = () => {
    setReloadKey((k) => k + 1);
    if (onShowToast) onShowToast('Reloading preview');
  };

  return (
    <section
      id="showcase"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 scroll-mt-24 reveal"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span
            className="font-mono-tech text-xs uppercase tracking-widest font-semibold"
            style={{ color: 'var(--accent)' }}
          >
            02 / Interactive Project Stage
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-1.5 tracking-tight">
            Inspect live builds &amp; case studies.
          </h2>
        </div>
        <p
          className="text-xs sm:text-sm max-w-md"
          style={{ color: 'var(--text-muted)' }}
        >
          Click any project to run it live, switch Desktop / Tablet / Mobile
          viewports, or open its engineering <strong>Case Study</strong> drawer.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-5 items-stretch">
        <div id="projectList" className="lg:col-span-5 flex flex-col gap-3">
          {PROJECTS.map((p) => {
            const isActive = p.id === active.id;
            return (
              <div
                key={p.id}
                className={`glass-card rounded-2xl p-5 transition-all ${
                  isActive
                    ? 'translate-x-1.5 shadow-xl'
                    : 'hover:translate-x-1 opacity-90 hover:opacity-100'
                }`}
                style={{
                  borderColor: isActive ? p.accent : 'var(--border)',
                  background: isActive ? `${p.accent}1a` : 'var(--card)'
                }}
              >
                <button
                  type="button"
                  onClick={() => handleSelectProject(p.id)}
                  className="w-full text-left"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-mono-tech text-[11px] font-semibold"
                      style={{ color: p.accent }}
                    >
                      {p.index} / {p.category}
                    </span>
                    <span
                      className="w-7 h-7 rounded-full flex items-center justify-center"
                      style={{
                        background: isActive ? p.accent : 'transparent',
                        color: isActive ? '#fff' : 'var(--text-muted)'
                      }}
                    >
                      <Play className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <h3
                    className="text-lg font-bold mt-2"
                    style={{ color: isActive ? p.accent : 'var(--text)' }}
                  >
                    {p.title}
                  </h3>
                  <p
                    className="text-xs leading-relaxed mt-1.5"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {p.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-md border font-mono-tech text-[10px]"
                        style={{
                          borderColor: isActive
                            ? `${p.accent}66`
                            : 'var(--border)',
                          color: isActive ? p.accent : 'var(--text-muted)'
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </button>

                <div
                  className="flex items-center justify-between gap-2 mt-3 pt-2.5 border-t"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <span
                    className={`text-[10px] font-mono-tech ${
                      isActive ? 'font-semibold' : ''
                    }`}
                    style={{ color: isActive ? p.accent : 'var(--text-muted)' }}
                  >
                    {isActive ? '● ACTIVE IN STAGE' : 'Click card to load'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(p.id)}
                    className="text-[11px] font-mono-tech underline-offset-4 hover:underline"
                    style={{ color: p.accent }}
                  >
                    Case Study →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-7 glass-card rounded-3xl flex flex-col overflow-hidden min-h-[440px]">
          <div
            className="px-4 py-3 border-b flex flex-wrap items-center justify-between gap-2"
            style={{
              borderColor: 'var(--border)',
              background: 'var(--bg-elevated)'
            }}
          >
            <div className="flex items-center gap-2 min-w-0">
              <div className="flex gap-1.5 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span
                id="stageTitle"
                className="font-mono-tech text-xs font-semibold truncate"
                style={{ color: active.accent }}
              >
                {active.title} — Live Stage
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                id="openCaseStudyBtn"
                type="button"
                onClick={() => onOpenCaseStudy(active.id)}
                className="px-2.5 py-1.5 rounded-lg text-[11px] font-mono-tech border transition hover:opacity-80"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--accent)',
                  background: 'var(--accent-soft)'
                }}
              >
                Case Study
              </button>

              <div
                className="hidden sm:flex items-center p-0.5 rounded-lg border"
                style={{ borderColor: 'var(--border)' }}
              >
                {VIEWPORTS.map((vp) => {
                  const isVp = vp.id === viewport;
                  return (
                    <button
                      key={vp.id}
                      type="button"
                      onClick={() => setViewport(vp.id)}
                      className={`vp-btn px-2 py-1 rounded text-[11px] font-mono-tech ${
                        isVp ? 'accent-btn font-semibold' : ''
                      }`}
                      style={isVp ? undefined : { color: 'var(--text-muted)' }}
                    >
                      {vp.label}
                    </button>
                  );
                })}
              </div>

              <button
                id="reloadIframeBtn"
                type="button"
                onClick={handleReload}
                title="Reload preview"
                aria-label="Reload preview"
                className="p-1.5 rounded-lg border hover:opacity-80"
                style={{
                  borderColor: 'var(--border)',
                  color: 'var(--text-muted)'
                }}
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>

              <a
                id="stageOpenLink"
                href={active.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-mono-tech font-semibold accent-btn"
              >
                Open <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div
            className="px-4 py-1.5 border-b font-mono-tech text-[11px] flex items-center gap-2 truncate"
            style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
          >
            <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
            <span id="stageUrl" className="truncate">
              {active.url}
            </span>
          </div>

          <div className="relative flex-1 p-3 flex items-center justify-center bg-black/25">
            <div
              id="iframeLoader"
              className="absolute inset-3 rounded-xl flex flex-col items-center justify-center gap-3 z-10 pointer-events-none transition-opacity duration-300"
              style={{
                background: 'var(--bg-elevated)',
                opacity: loading ? 1 : 0
              }}
            >
              <div className="w-40 h-2 rounded-full shimmer-bar" />
              <span
                className="font-mono-tech text-xs"
                style={{ color: 'var(--text-muted)' }}
              >
                Loading live deployment…
              </span>
            </div>

            <iframe
              key={`${active.id}-${reloadKey}`}
              id="stageIframe"
              src={active.url}
              title="Live Project Stage"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              onLoad={() => setLoading(false)}
              className="h-[380px] sm:h-[420px] w-full rounded-xl bg-white border transition-all duration-300"
              style={{
                borderColor: 'var(--border)',
                maxWidth: vpConfig.maxWidth
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
