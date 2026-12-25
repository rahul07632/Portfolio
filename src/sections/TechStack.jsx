import React, { useState } from 'react';
import { SKILLS } from '../data/portfolioData';

const CATEGORIES = ['All', 'Frontend', 'Backend', 'Database', 'Tools'];

export default function TechStack() {
  const [filter, setFilter] = useState('All');

  const items =
    filter === 'All' ? SKILLS : SKILLS.filter((s) => s.group === filter);

  return (
    <section
      id="craft"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 scroll-mt-24 reveal"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span
            className="font-mono-tech text-xs uppercase tracking-widest font-semibold"
            style={{ color: 'var(--accent)' }}
          >
            03 / Technical Craft
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-1.5 tracking-tight">
            Skill Constellation.
          </h2>
        </div>

        <div className="overflow-x-auto no-scrollbar">
          <div
            id="skillFilters"
            className="inline-flex items-center gap-1 p-1 rounded-xl border min-w-max"
            style={{
              borderColor: 'var(--border)',
              background: 'var(--bg-elevated)'
            }}
          >
            {CATEGORIES.map((cat) => {
              const count =
                cat === 'All'
                  ? SKILLS.length
                  : SKILLS.filter((s) => s.group === cat).length;
              const active = cat === filter;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono-tech transition inline-flex items-center gap-1.5 ${
                    active ? 'accent-btn font-semibold' : 'hover:opacity-80'
                  }`}
                  style={active ? undefined : { color: 'var(--text-muted)' }}
                >
                  {cat}
                  <span className="opacity-70 text-[10px]">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div
        id="skillsGrid"
        className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3"
      >
        {items.map((skill) => (
          <div
            key={skill.name}
            className="glass-card rounded-2xl p-4 hover:-translate-y-1 transition"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-sm">{skill.name}</span>
              <span
                className="text-[10px] font-mono-tech px-2 py-0.5 rounded-md border"
                style={{
                  borderColor: 'var(--border)',
                  color: 'var(--accent)'
                }}
              >
                {skill.group}
              </span>
            </div>
            <p
              className="text-xs mt-2 leading-relaxed"
              style={{ color: 'var(--text-muted)' }}
            >
              {skill.note}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
