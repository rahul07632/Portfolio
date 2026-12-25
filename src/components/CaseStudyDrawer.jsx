import React from 'react';
import { X, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export default function CaseStudyDrawer({ projectId, onClose }) {
  const isOpen = Boolean(projectId);
  const project = PROJECTS.find((p) => p.id === projectId) || PROJECTS[0];

  return (
    <>
      <div
        id="caseBackdrop"
        onClick={onClose}
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm ${
          isOpen ? '' : 'hidden'
        }`}
      />
      <aside
        id="caseDrawer"
        aria-label="Project Case Study"
        className={`fixed top-0 right-0 bottom-0 z-[55] w-full max-w-md border-l shadow-2xl flex flex-col overflow-hidden ${
          isOpen ? 'open' : ''
        }`}
        style={{
          borderColor: 'var(--border)',
          background: 'var(--bg-elevated)'
        }}
      >
        <div
          className="px-5 py-4 border-b flex items-center justify-between"
          style={{ borderColor: 'var(--border)' }}
        >
          <div>
            <span
              id="caseTag"
              className="font-mono-tech text-[10px] uppercase tracking-widest"
              style={{ color: project.accent }}
            >
              {project.index} / {project.category}
            </span>
            <h3 id="caseTitle" className="font-bold text-lg">
              {project.title}
            </h3>
          </div>
          <button
            id="closeCaseDrawer"
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="p-2 rounded-xl border"
            style={{ borderColor: 'var(--border)' }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div id="caseBody" className="p-5 overflow-y-auto space-y-5 flex-1 text-sm">
          <div className="space-y-2">
            <div
              className="font-mono-tech text-[11px] uppercase tracking-wider"
              style={{ color: 'var(--text-muted)' }}
            >
              Problem
            </div>
            <p className="leading-relaxed">{project.caseStudy.problem}</p>
          </div>

          <div
            className="space-y-2 border-t pt-4"
            style={{ borderColor: 'var(--border)' }}
          >
            <div
              className="font-mono-tech text-[11px] uppercase tracking-wider"
              style={{ color: 'var(--text-muted)' }}
            >
              Implementation Approach
            </div>
            <p
              className="leading-relaxed"
              style={{ color: 'var(--text-muted)' }}
            >
              {project.caseStudy.approach}
            </p>
          </div>

          <div
            className="space-y-2 border-t pt-4"
            style={{ borderColor: 'var(--border)' }}
          >
            <div
              className="font-mono-tech text-[11px] uppercase tracking-wider"
              style={{ color: 'var(--text-muted)' }}
            >
              Key Technical Decisions
            </div>
            <ul className="space-y-2">
              {project.caseStudy.decisions.map((decision, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span
                    className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ background: project.accent }}
                  />
                  <span style={{ color: 'var(--text-muted)' }}>{decision}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="border-t pt-4 flex flex-wrap gap-1.5"
            style={{ borderColor: 'var(--border)' }}
          >
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-lg border font-mono-tech text-[11px]"
                style={{
                  borderColor: `${project.accent}55`,
                  color: project.accent
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="p-4 border-t flex gap-2" style={{ borderColor: 'var(--border)' }}>
          <a
            id="caseLiveLink"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-2.5 rounded-xl text-center text-xs font-mono-tech font-semibold accent-btn inline-flex items-center justify-center gap-1.5"
          >
            Launch Live Site <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </aside>
    </>
  );
}
