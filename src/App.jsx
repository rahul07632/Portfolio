import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useLocation, Routes, Route, Navigate } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import CustomCursor from './components/CustomCursor';
import IntroCurtain from './components/IntroCurtain';
import ThemeWipe from './components/ThemeWipe';
import ScrollProgress from './components/ScrollProgress';
import ThreeCanvas from './components/ThreeCanvas';
import Navbar from './components/Navbar';
import MobileMenu from './components/MobileMenu';
import CaseStudyDrawer from './components/CaseStudyDrawer';
import TerminalModal from './components/TerminalModal';
import ResumeModal from './components/ResumeModal';
import CommandPalette from './components/CommandPalette';
import Footer from './components/Footer';
import Toast from './components/Toast';
import Hero from './sections/Hero';
import Identity from './sections/Identity';
import Projects from './sections/Projects';
import TechStack from './sections/TechStack';
import Contact from './sections/Contact';
import { SCENES, PERSONAL_INFO } from './data/portfolioData';
import {
  subscribeSfxState,
  toggleSfx,
  setSfxMuted,
  setSfxTheme,
  playThemeSwitchSound,
  playPulseBoom,
  attachGlobalSfxListeners
} from './utils/sfx';
import './styles.css';

const SECTION_IDS = ['hero', 'identity', 'showcase', 'craft', 'dispatch'];

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('rv_upgraded_theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {}
    return 'dark';
  });

  const [activeSceneId, setActiveSceneId] = useState(() =>
    theme === 'dark' ? 'aurora' : 'silkwave'
  );
  const [shockTrigger, setShockTrigger] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [isIntroOpen, setIsIntroOpen] = useState(true);
  const [isSfxActive, setIsSfxActive] = useState(true);
  const [isTouring, setIsTouring] = useState(false);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isTermOpen, setIsTermOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isCmdOpen, setIsCmdOpen] = useState(false);
  const [caseStudyId, setCaseStudyId] = useState(null);
  const [toast, setToast] = useState({ visible: false, message: '' });

  const location = useLocation();
  const wipeRef = useRef(null);
  const scrollPctRef = useRef(0);
  const toastTimerRef = useRef(null);
  const tourRafRef = useRef(null);
  const isTouringRef = useRef(false);
  const themeRef = useRef(theme);
  const themeTimerRef = useRef(null);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  // Toast helper
  const showToast = useCallback((message) => {
    setToast({ visible: true, message });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast({ visible: false, message: '' });
    }, 2400);
  }, []);

  // Subscribe to Web Audio SFX state & global hover/click listeners
  useEffect(() => {
    const unsubscribe = subscribeSfxState(setIsSfxActive);
    const cleanupSfx = attachGlobalSfxListeners();
    return () => {
      unsubscribe();
      cleanupSfx();
    };
  }, []);

  // Sync data-theme attribute, storage, SFX character, and favicon
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    setSfxTheme(theme);
    try {
      localStorage.setItem('rv_upgraded_theme', theme);
    } catch {}
    const favicon = document.querySelector("link[rel~='icon']");
    if (favicon) {
      favicon.href =
        theme === 'light' ? '/favicon-light.svg' : '/favicon-dark.svg';
    }
  }, [theme]);

  // Body scroll lock for overlays/drawers
  useEffect(() => {
    const locked =
      isMobileMenuOpen ||
      isTermOpen ||
      isResumeOpen ||
      isCmdOpen ||
      Boolean(caseStudyId);
    document.body.style.overflow = locked ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen, isTermOpen, isResumeOpen, isCmdOpen, caseStudyId]);

  // React Router path-to-section smooth scroll sync
  useEffect(() => {
    const pathToSection = {
      '/': 'hero',
      '/opening': 'hero',
      '/identity': 'identity',
      '/about': 'identity',
      '/showcase': 'showcase',
      '/work': 'showcase',
      '/projects': 'showcase',
      '/craft': 'craft',
      '/skills': 'craft',
      '/stack': 'craft',
      '/dispatch': 'dispatch',
      '/contact': 'dispatch'
    };
    const targetId = pathToSection[location.pathname.toLowerCase()];
    if (targetId && targetId !== 'hero') {
      const el = document.getElementById(targetId);
      if (el) {
        const timer = setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
        return () => clearTimeout(timer);
      }
    }
  }, [location.pathname]);

  // Smooth scroll to section
  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Pulse shockwave + sub-bass boom
  const triggerPulse = useCallback((withToast = false) => {
    setShockTrigger((n) => n + 1);
    playPulseBoom();
    if (withToast) showToast('3D Shockwave + Bass!');
  }, [showToast]);

  // Theme switch with circular clip-path wipe
  const applyTheme = useCallback(
    (next, e) => {
      if (next === themeRef.current) return;
      playThemeSwitchSound(next);

      const wipe = wipeRef.current;
      const x =
        e && e.clientX ? Math.round((e.clientX / window.innerWidth) * 100) : 50;
      const y =
        e && e.clientY
          ? Math.round((e.clientY / window.innerHeight) * 100)
          : 50;

      if (wipe) {
        wipe.style.background = next === 'light' ? '#f5f2eb' : '#0b0d13';
        wipe.style.opacity = '0.92';
        wipe.style.clipPath = `circle(0% at ${x}% ${y}%)`;
        requestAnimationFrame(() => {
          wipe.style.clipPath = `circle(150% at ${x}% ${y}%)`;
        });
      }

      if (themeTimerRef.current) clearTimeout(themeTimerRef.current);
      themeTimerRef.current = setTimeout(() => {
        setTheme(next);
        setActiveSceneId(SCENES[next][0].id);
        setShockTrigger((n) => n + 1);
        if (wipe) wipe.style.opacity = '0';
        showToast(
          next === 'dark'
            ? 'Dark Mode · Cyber-Arcade SFX'
            : 'Light Mode · Bubble Pop & Boing SFX'
        );
      }, 360);
    },
    [showToast]
  );

  const handleToggleTheme = useCallback(
    (e) => {
      applyTheme(themeRef.current === 'dark' ? 'light' : 'dark', e);
    },
    [applyTheme]
  );

  const handleSelectScene = useCallback(
    (sceneId, silent = false) => {
      setActiveSceneId(sceneId);
      setShockTrigger((n) => n + 1);
      playPulseBoom();
      if (!silent) {
        const all = [...SCENES.dark, ...SCENES.light];
        const found = all.find((s) => s.id === sceneId);
        showToast(`3D Scene: ${found ? found.label : sceneId}`);
      }
    },
    [showToast]
  );

  const handleToggleSfx = useCallback(() => {
    const nextMuted = isSfxActive; // currently active -> mute
    toggleSfx();
    showToast(nextMuted ? 'Sound Effects Muted' : 'Sound Effects ON');
  }, [isSfxActive, showToast]);

  const copyEmail = useCallback(() => {
    const email = PERSONAL_INFO.email;
    const done = () => showToast('Email copied!');
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = email;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {}
      document.body.removeChild(ta);
      done();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(done).catch(fallback);
    } else {
      fallback();
    }
  }, [showToast]);

  // Opt-in Auto Tour (uses instant scroll steps while disabling CSS smooth-scroll)
  const stopTour = useCallback(() => {
    isTouringRef.current = false;
    setIsTouring(false);
    document.documentElement.style.scrollBehavior = '';
    if (tourRafRef.current) {
      cancelAnimationFrame(tourRafRef.current);
      tourRafRef.current = null;
    }
  }, []);

  const startTour = useCallback(() => {
    stopTour();
    const maxY = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
    if (maxY < 10) {
      showToast('Nothing to scroll');
      return;
    }

    isTouringRef.current = true;
    setIsTouring(true);
    document.documentElement.style.scrollBehavior = 'auto';

    let startY = window.scrollY;
    if (maxY - startY < 120) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      startY = 0;
    }

    const dist = maxY - startY;
    const duration = Math.max(4000, Math.min(12000, (dist / maxY) * 12000));
    const start = performance.now();

    const step = (now) => {
      if (!isTouringRef.current) return;
      const p = Math.min(1, (now - start) / duration);
      const eased = 0.5 - Math.cos(Math.PI * p) / 2;
      window.scrollTo({ top: startY + dist * eased, behavior: 'instant' });
      if (p < 1) {
        tourRafRef.current = requestAnimationFrame(step);
      } else {
        window.scrollTo({ top: maxY, behavior: 'instant' });
        stopTour();
        showToast('Tour complete');
      }
    };

    tourRafRef.current = requestAnimationFrame(step);
  }, [stopTour, showToast]);

  const handleToggleTour = useCallback(() => {
    if (isTouringRef.current) stopTour();
    else startTour();
  }, [startTour, stopTour]);

  // Card spotlight tracking (--mx / --my)
  useEffect(() => {
    const onPointerMove = (e) => {
      const card =
        e.target && e.target.closest && e.target.closest('.glass-card');
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
    };
    document.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => document.removeEventListener('pointermove', onPointerMove);
  }, []);

  // Scroll progress & scroll spy
  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const pct = Math.max(0, Math.min(1, window.scrollY / max));
      scrollPctRef.current = pct;
      setScrollPct(pct);

      let cur = 'hero';
      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 180) cur = id;
      });
      setActiveSection(cur);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Cancel tour on user wheel/touch
  useEffect(() => {
    const cancel = () => {
      if (isTouringRef.current) stopTour();
    };
    window.addEventListener('wheel', cancel, { passive: true });
    window.addEventListener('touchstart', cancel, { passive: true });
    return () => {
      window.removeEventListener('wheel', cancel);
      window.removeEventListener('touchstart', cancel);
      stopTour();
    };
  }, [stopTour]);

  // Global keyboard shortcuts (Ctrl/Cmd+K, backtick, Escape, scroll keys for tour)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (
        isTouringRef.current &&
        [
          'ArrowDown',
          'ArrowUp',
          'PageDown',
          'PageUp',
          'Home',
          'End',
          'Escape',
          ' '
        ].includes(e.key)
      ) {
        stopTour();
      }

      if (isMobileMenuOpen) return;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCmdOpen(true);
      } else if (
        e.key === '`' &&
        !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)
      ) {
        e.preventDefault();
        setIsTermOpen(true);
      } else if (e.key === 'Escape') {
        setIsTermOpen(false);
        setIsResumeOpen(false);
        setIsCmdOpen(false);
        setCaseStudyId(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileMenuOpen, stopTour]);

  // Scroll-reveal IntersectionObserver
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('in');
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [location.pathname]);

  // Command palette actions
  const commands = useMemo(
    () => [
      {
        label: 'Open Developer Terminal (~/)',
        group: 'Power',
        run: () => setIsTermOpen(true)
      },
      {
        label: 'Open Case Study: Todo Application',
        group: 'Case Study',
        run: () => setCaseStudyId('todo')
      },
      {
        label: 'Open Case Study: Wikipedia Search Engine',
        group: 'Case Study',
        run: () => setCaseStudyId('wiki')
      },
      {
        label: 'Open Case Study: Countries Population Explorer',
        group: 'Case Study',
        run: () => setCaseStudyId('countries')
      },
      {
        label: 'Trigger 3D Pulse + Bass Boom',
        group: '3D + SFX',
        run: () => triggerPulse(true)
      },
      {
        label: 'Toggle Theme (Dark ↔ Light)',
        group: 'Theme',
        run: () => handleToggleTheme()
      },
      {
        label: 'Toggle SFX Sound',
        group: 'Audio',
        run: () => handleToggleSfx()
      },
      { label: 'Copy Email Address', group: 'Contact', run: copyEmail },
      {
        label: 'Open Resume Viewer',
        group: 'Action',
        run: () => setIsResumeOpen(true)
      },
      {
        label: 'Jump to Hero / Showcase / Stack / Contact',
        group: 'Section',
        run: () => scrollToSection('showcase')
      }
    ],
    [triggerPulse, handleToggleTheme, handleToggleSfx, copyEmail, scrollToSection]
  );

  const mainContent = (
    <main className="relative z-10 pt-20">
      <Hero
        theme={theme}
        isSfxActive={isSfxActive}
        activeSceneId={activeSceneId}
        scrollPct={scrollPct}
        onSelectScene={(id) => handleSelectScene(id, false)}
        onPulse={() => triggerPulse(true)}
        onOpenTerminal={() => setIsTermOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
        onReplayIntro={() => {
          setIsIntroOpen(true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onExploreProjects={() => scrollToSection('showcase')}
      />

      <Identity />

      <Projects
        onOpenCaseStudy={(id) => setCaseStudyId(id)}
        onShowToast={showToast}
      />

      <TechStack />

      <Contact onCopyEmail={copyEmail} onShowToast={showToast} />
    </main>
  );

  return (
    <div className="min-h-screen relative">
      <CustomCursor />

      <IntroCurtain
        isOpen={isIntroOpen}
        onClose={() => setIsIntroOpen(false)}
        onPulse={() => setShockTrigger((n) => n + 1)}
      />

      <ScrollProgress progress={scrollPct} />
      <ThemeWipe wipeRef={wipeRef} />

      <div className="ambient-orb orb-a" aria-hidden="true" />
      <div className="ambient-orb orb-b" aria-hidden="true" />
      <div className="bg-grid" aria-hidden="true" />

      <ThreeCanvas
        theme={theme}
        activeSceneId={activeSceneId}
        shockTrigger={shockTrigger}
        scrollPctRef={scrollPctRef}
      />

      <Navbar
        theme={theme}
        activeSection={activeSection}
        isSfxActive={isSfxActive}
        isTouring={isTouring}
        onNavigate={scrollToSection}
        onOpenTerminal={() => setIsTermOpen(true)}
        onToggleSfx={handleToggleSfx}
        onOpenCommandPalette={() => setIsCmdOpen(true)}
        onToggleTour={handleToggleTour}
        onToggleTheme={handleToggleTheme}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      <MobileMenu
        isOpen={isMobileMenuOpen}
        activeSection={activeSection}
        onClose={() => setIsMobileMenuOpen(false)}
        onNavigate={scrollToSection}
        onStartTour={startTour}
        onPulse={() => triggerPulse(true)}
        onToggleTheme={handleToggleTheme}
        onOpenTerminal={() => setIsTermOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      <Routes>
        <Route path="/" element={mainContent} />
        <Route path="/opening" element={mainContent} />
        <Route path="/identity" element={mainContent} />
        <Route path="/about" element={mainContent} />
        <Route path="/showcase" element={mainContent} />
        <Route path="/work" element={mainContent} />
        <Route path="/projects" element={mainContent} />
        <Route path="/craft" element={mainContent} />
        <Route path="/skills" element={mainContent} />
        <Route path="/stack" element={mainContent} />
        <Route path="/dispatch" element={mainContent} />
        <Route path="/contact" element={mainContent} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer
        onOpenTerminal={() => setIsTermOpen(true)}
        onScrollTop={() => scrollToSection('hero')}
      />

      <CaseStudyDrawer
        projectId={caseStudyId}
        onClose={() => setCaseStudyId(null)}
      />

      <TerminalModal
        isOpen={isTermOpen}
        theme={theme}
        onClose={() => setIsTermOpen(false)}
        onSetTheme={(t) => applyTheme(t)}
        onSelectScene={handleSelectScene}
        onOpenCaseStudy={(id) => setCaseStudyId(id)}
        onOpenResume={() => setIsResumeOpen(true)}
        onPulse={() => triggerPulse(false)}
        onSetSfxMuted={(muted) => setSfxMuted(muted)}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        onShowToast={showToast}
      />

      <CommandPalette
        isOpen={isCmdOpen}
        commands={commands}
        onClose={() => setIsCmdOpen(false)}
      />

      <Toast toast={toast} />

      <Analytics />
    </div>
  );
}
