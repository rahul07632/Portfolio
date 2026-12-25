import React, { useRef } from 'react';
import { Download, Printer, X, FileText } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose, onShowToast }) {
  const iframeRef = useRef(null);
  const resumeUrl = '/resume.html';

  const handlePrint = () => {
    try {
      iframeRef.current?.contentWindow?.print();
      if (onShowToast) onShowToast('Opening print dialog for resume.html');
    } catch {
      window.print();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      id="resumeModal"
      onClick={(e) => {
        if (e.target.id === 'resumeModal') onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-black/75 backdrop-blur-md"
    >
      <div
        className="w-full max-w-5xl h-[92vh] sm:h-[90vh] rounded-3xl border overflow-hidden shadow-2xl flex flex-col"
        style={{
          borderColor: 'var(--border)',
          background: 'var(--bg-elevated)'
        }}
      >
        <div
          className="px-4 sm:px-5 py-3.5 border-b flex items-center justify-between gap-2"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <FileText
              className="w-4 h-4 shrink-0"
              style={{ color: 'var(--accent)' }}
            />
            <div className="truncate">
              <h3 className="font-bold text-sm sm:text-base truncate">
                Resume Viewer — {PERSONAL_INFO.name}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href={resumeUrl}
              download="Rahul_Vishwakarma_Resume.html"
              className="px-2.5 sm:px-3.5 py-1.5 rounded-xl text-[11px] font-mono-tech border inline-flex items-center gap-1.5 hover:opacity-80 transition"
              style={{
                borderColor: 'var(--border)',
                background: 'var(--bg-surface)',
                color: 'var(--text)'
              }}
            >
              <Download className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
              <span className="hidden sm:inline">Download</span>
            </a>

            <button
              id="printResumeBtn"
              type="button"
              onClick={handlePrint}
              className="accent-btn px-2.5 sm:px-3.5 py-1.5 rounded-xl text-[11px] font-mono-tech font-semibold inline-flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print / PDF</span>
            </button>

            <button
              id="closeResumeModal"
              type="button"
              aria-label="Close resume modal"
              onClick={onClose}
              className="p-2 rounded-xl border hover:opacity-80 transition"
              style={{ borderColor: 'var(--border)' }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <iframe
          ref={iframeRef}
          id="resumeIframe"
          title="Rahul Vishwakarma - Resume"
          src={resumeUrl}
          className="flex-1 w-full h-full bg-white border-0"
        />
      </div>
    </div>
  );
}
