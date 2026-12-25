import React, { useState } from 'react';
import { IDENTITY_DATA } from '../data/portfolioData';

const TABS = [
  { id: 'story', label: 'Narrative' },
  { id: 'education', label: 'Education' },
  { id: 'principles', label: 'Principles' }
];

export default function Identity() {
  const [activeTab, setActiveTab] = useState('story');

  return (
    <section
      id="identity"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 scroll-mt-24 reveal"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span
            className="font-mono-tech text-xs uppercase tracking-widest font-semibold"
            style={{ color: 'var(--accent)' }}
          >
            01 / Identity Dossier
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-1.5 tracking-tight">
            Background &amp; Approach.
          </h2>
        </div>

        <div
          className="inline-flex items-center gap-1 p-1 rounded-xl border w-max"
          style={{
            borderColor: 'var(--border)',
            background: 'var(--bg-elevated)'
          }}
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`id-tab px-3.5 py-2 rounded-lg text-xs font-mono-tech transition ${
                  active ? 'font-semibold accent-btn' : 'hover:opacity-80'
                }`}
                style={active ? undefined : { color: 'var(--text-muted)' }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div id="identityPanel" className="glass-card rounded-3xl p-6 sm:p-8">
        {activeTab === 'story' && (
          <div className="grid md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-4">
              <span
                className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-[11px] font-mono-tech font-semibold"
                style={{
                  background: 'var(--accent-soft)',
                  color: 'var(--accent)'
                }}
              >
                {IDENTITY_DATA.narrative.badge}
              </span>
              <p className="text-base sm:text-lg leading-relaxed">
                I&apos;m a{' '}
                <strong>2025 Computer Science &amp; Engineering Fresher</strong>{' '}
                from Shri Ram Institute of Science and Technology, Jabalpur,
                trained in Full-Stack Web Development at{' '}
                <strong>NxtWave CCBP 4.0 Academy</strong>.
              </p>
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'var(--text-muted)' }}
              >
                {IDENTITY_DATA.narrative.subText}
              </p>
            </div>

            <div className="md:col-span-4 grid grid-cols-2 gap-3">
              <div
                className="p-4 rounded-2xl border text-center"
                style={{
                  borderColor: 'var(--border)',
                  background: 'var(--bg-elevated)'
                }}
              >
                <div className="text-2xl font-bold gradient-text">2025</div>
                <div
                  className="text-[11px] font-mono-tech mt-1"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Graduation
                </div>
              </div>
              <div
                className="p-4 rounded-2xl border text-center"
                style={{
                  borderColor: 'var(--border)',
                  background: 'var(--bg-elevated)'
                }}
              >
                <div className="text-2xl font-bold">MERN</div>
                <div
                  className="text-[11px] font-mono-tech mt-1"
                  style={{ color: 'var(--text-muted)' }}
                >
                  + Python / SQL
                </div>
              </div>
              <div
                className="col-span-2 p-4 rounded-2xl border text-center"
                style={{
                  borderColor: 'var(--border)',
                  background: 'var(--bg-elevated)'
                }}
              >
                <div className="text-sm font-semibold">
                  Katni, Madhya Pradesh
                </div>
                <div className="text-[11px] font-mono-tech mt-0.5 text-emerald-400">
                  Open to relocation / remote
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'education' && (
          <div className="grid md:grid-cols-2 gap-4">
            {IDENTITY_DATA.education.map((item) => (
              <div
                key={item.title}
                className="p-5 rounded-2xl border space-y-2"
                style={{
                  borderColor: 'var(--border)',
                  background: 'var(--bg-elevated)'
                }}
              >
                <span
                  className="font-mono-tech text-[11px] font-semibold"
                  style={{ color: 'var(--accent)' }}
                >
                  {item.period}
                </span>
                <h3 className="font-bold text-lg">{item.title}</h3>
                <div
                  className="text-xs font-mono-tech"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {item.institution}
                </div>
                <p
                  className="text-sm pt-1"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'principles' && (
          <div className="grid md:grid-cols-3 gap-4">
            {IDENTITY_DATA.principles.map((p) => (
              <div
                key={p.num}
                className="p-5 rounded-2xl border space-y-2"
                style={{
                  borderColor: 'var(--border)',
                  background: 'var(--bg-elevated)'
                }}
              >
                <div
                  className="font-mono-tech text-xs font-semibold"
                  style={{ color: 'var(--accent)' }}
                >
                  {p.num}
                </div>
                <h3 className="font-bold">{p.title}</h3>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
