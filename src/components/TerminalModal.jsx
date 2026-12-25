import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { PROJECTS, SKILLS, SCENES, PERSONAL_INFO } from '../data/portfolioData';
import { playTermBeep } from '../utils/sfx';

const TERM_CHIPS = [
  'help',
  'whoami',
  'projects',
  'skills',
  'education',
  'theme light',
  'theme dark',
  'pulse',
  'contact',
  'clear'
];

const INITIAL_LINES = [
  {
    id: 'welcome-1',
    type: 'welcome'
  }
];

export default function TerminalModal({
  isOpen,
  theme,
  onClose,
  onSetTheme,
  onSelectScene,
  onOpenCaseStudy,
  onOpenResume,
  onPulse,
  onSetSfxMuted
}) {
  const [lines, setLines] = useState(INITIAL_LINES);
  const [input, setInput] = useState('');
  const historyRef = useRef([]);
  const histIdxRef = useRef(-1);
  const outputRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  const appendLine = (entry) => {
    setLines((prev) => [
      ...prev,
      { id: `${Date.now()}-${Math.random()}`, ...entry }
    ]);
  };

  const runCommand = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    historyRef.current.unshift(trimmed);
    histIdxRef.current = -1;
    playTermBeep();

    appendLine({ type: 'cmd', text: trimmed });

    const parts = trimmed.toLowerCase().split(/\s+/);
    const cmd = parts[0];
    const arg = parts[1];

    switch (cmd) {
      case 'help':
        appendLine({ type: 'help' });
        break;
      case 'whoami':
        appendLine({ type: 'whoami' });
        break;
      case 'projects':
        appendLine({ type: 'projects' });
        break;
      case 'skills':
        appendLine({
          type: 'text',
          color: 'text-slate-200',
          text: SKILLS.map((s) => s.name).join(' · ')
        });
        break;
      case 'education':
        appendLine({ type: 'education' });
        break;
      case 'contact':
        appendLine({ type: 'contact' });
        break;
      case 'resume':
        onClose();
        onOpenResume();
        break;
      case 'theme':
        if (arg === 'light' || arg === 'dark') {
          onSetTheme(arg);
          appendLine({
            type: 'text',
            color: 'text-emerald-400',
            text: `Switched theme → ${arg}`
          });
        } else {
          appendLine({
            type: 'text',
            color: 'text-amber-300',
            text: 'Usage: theme dark | theme light'
          });
        }
        break;
      case 'scene': {
        const allScenes = [...SCENES.dark, ...SCENES.light].map((s) => s.id);
        if (allScenes.includes(arg)) {
          const isLightScene = SCENES.light.some((s) => s.id === arg);
          if (isLightScene && theme !== 'light') onSetTheme('light');
          if (!isLightScene && theme !== 'dark') onSetTheme('dark');
          onSelectScene(arg, true);
          appendLine({
            type: 'text',
            color: 'text-emerald-400',
            text: `3D scene → ${arg}`
          });
        } else {
          appendLine({
            type: 'text',
            color: 'text-amber-300',
            text: `Valid scenes: ${allScenes.join(', ')}`
          });
        }
        break;
      }
      case 'case':
        if (PROJECTS.some((p) => p.id === arg)) {
          onClose();
          onOpenCaseStudy(arg);
        } else {
          appendLine({
            type: 'text',
            color: 'text-amber-300',
            text: 'Usage: case todo | case wiki | case countries'
          });
        }
        break;
      case 'pulse':
        onPulse();
        appendLine({
          type: 'text',
          color: 'text-emerald-400',
          text: 'Shockwave + sub-bass boom fired!'
        });
        break;
      case 'sfx':
        if (arg === 'on') {
          onSetSfxMuted(false);
          appendLine({
            type: 'text',
            color: 'text-emerald-400',
            text: 'SFX enabled.'
          });
        } else if (arg === 'off') {
          onSetSfxMuted(true);
          appendLine({
            type: 'text',
            color: 'text-slate-400',
            text: 'SFX muted.'
          });
        } else {
          appendLine({
            type: 'text',
            color: 'text-amber-300',
            text: 'Usage: sfx on | sfx off'
          });
        }
        break;
      case 'clear':
        setLines([]);
        break;
      case 'exit':
        onClose();
        break;
      default:
        appendLine({
          type: 'notfound',
          cmd
        });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const handleKeyDown = (e) => {
    const history = historyRef.current;
    if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault();
      histIdxRef.current = Math.min(history.length - 1, histIdxRef.current + 1);
      setInput(history[histIdxRef.current]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      histIdxRef.current = Math.max(-1, histIdxRef.current - 1);
      setInput(histIdxRef.current >= 0 ? history[histIdxRef.current] : '');
    }
  };

  if (!isOpen) return null;

  return (
    <div
      id="termModal"
      onClick={(e) => {
        if (e.target.id === 'termModal') onClose();
      }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md"
    >
      <div
        className="w-full max-w-2xl rounded-2xl border overflow-hidden shadow-2xl flex flex-col max-h-[82vh]"
        style={{
          borderColor: 'var(--border-strong)',
          background: '#0a0e14',
          color: '#e2e8f0'
        }}
      >
        <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between bg-[#111722]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            <span className="font-mono-tech text-xs text-slate-300 ml-2">
              rahul@portfolio: ~
            </span>
          </div>
          <button
            id="closeTermModal"
            type="button"
            onClick={onClose}
            aria-label="Close terminal"
            className="p-1.5 rounded-lg border border-white/10 text-slate-300 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div
          id="termOutput"
          ref={outputRef}
          className="p-4 font-mono-tech text-xs leading-relaxed overflow-y-auto flex-1 space-y-2 min-h-[260px]"
        >
          {lines.map((line) => {
            if (line.type === 'welcome') {
              return (
                <div key={line.id}>
                  <div className="text-[#e85d3f] font-semibold">
                    Welcome to Rahul Vishwakarma&apos;s interactive shell (v3.0)
                  </div>
                  <div className="text-slate-400">
                    Type <span className="text-emerald-300">help</span> or click
                    a quick command below.
                  </div>
                </div>
              );
            }
            if (line.type === 'cmd') {
              return (
                <div key={line.id} className="text-slate-400">
                  <span className="text-[#e85d3f]">rahul@dev:~$</span>{' '}
                  {line.text}
                </div>
              );
            }
            if (line.type === 'help') {
              return (
                <div key={line.id}>
                  <div className="text-emerald-300">Available commands:</div>
                  <div className="text-slate-300 pl-2">
                    whoami · projects · skills · education · contact · resume
                  </div>
                  <div className="text-slate-300 pl-2">
                    theme &lt;dark|light&gt; · scene
                    &lt;aurora|helix|nebula|silkwave|rings|prism&gt;
                  </div>
                  <div className="text-slate-300 pl-2">
                    case &lt;todo|wiki|countries&gt; · pulse · sfx &lt;on|off&gt;
                    · clear · exit
                  </div>
                </div>
              );
            }
            if (line.type === 'whoami') {
              return (
                <div key={line.id} className="text-slate-200">
                  <strong className="text-white">{PERSONAL_INFO.name}</strong> —
                  2025 B.Tech CSE Fresher · Full-Stack Developer
                  <br />
                  Location: {PERSONAL_INFO.location} · Status:{' '}
                  <span className="text-emerald-400">
                    Ready to Join Immediately
                  </span>
                </div>
              );
            }
            if (line.type === 'projects') {
              return (
                <div key={line.id} className="space-y-1">
                  {PROJECTS.map((p) => (
                    <div key={p.id} className="text-slate-200">
                      {p.index}.{' '}
                      <strong style={{ color: p.accent }}>{p.title}</strong> —{' '}
                      {p.url}{' '}
                      <span className="text-slate-400">
                        [type: case {p.id}]
                      </span>
                    </div>
                  ))}
                </div>
              );
            }
            if (line.type === 'education') {
              return (
                <div key={line.id} className="text-slate-200">
                  • B.Tech CSE (2021–2025) — Shri Ram Institute of Science &amp;
                  Technology, Jabalpur
                  <br />• Full-Stack Web Dev (CCBP 4.0) — NxtWave Academy
                </div>
              );
            }
            if (line.type === 'contact') {
              return (
                <div key={line.id} className="text-slate-200">
                  Email: {PERSONAL_INFO.email}
                  <br />
                  Phone: {PERSONAL_INFO.phone}
                  <br />
                  GitHub: github.com/rahul07632
                  <br />
                  LinkedIn: linkedin.com/in/rahulvishwakarma78/
                </div>
              );
            }
            if (line.type === 'notfound') {
              return (
                <div key={line.id} className="text-rose-400">
                  Command not found: {line.cmd}. Type{' '}
                  <span className="underline">help</span>.
                </div>
              );
            }
            return (
              <div key={line.id} className={line.color || 'text-slate-200'}>
                {line.text}
              </div>
            );
          })}
        </div>

        <div
          id="termQuickChips"
          className="px-4 py-2 border-t border-white/10 flex flex-wrap gap-1.5 bg-[#0f141e]"
        >
          {TERM_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => runCommand(chip)}
              className="px-2 py-1 rounded-md border border-white/10 text-[10px] font-mono-tech text-slate-300 hover:border-[#e85d3f] hover:text-white transition"
            >
              {chip}
            </button>
          ))}
        </div>

        <form
          id="termForm"
          onSubmit={handleSubmit}
          className="px-4 py-3 border-t border-white/10 flex items-center gap-2 bg-[#0b1018]"
        >
          <span className="font-mono-tech text-xs font-semibold text-[#e85d3f] shrink-0">
            rahul@dev:~$
          </span>
          <input
            id="termInput"
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            spellCheck={false}
            placeholder="Type help, whoami, projects, theme light, pulse..."
            className="w-full bg-transparent font-mono-tech text-xs text-slate-100 focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}
