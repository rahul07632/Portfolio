import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Phone, Send, ExternalLink, Loader2, Check, Copy } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/Icons';
import { EMAILJS_CONFIG, PERSONAL_INFO } from '../data/portfolioData';
import { playPulseBoom } from '../utils/sfx';

export default function Contact({ onCopyEmail, onShowToast }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSending, setIsSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState(null);

  const handleCopyClick = () => {
    onCopyEmail();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !emailRegex.test(email) || !subject || !message) {
      setStatus({
        type: 'error',
        text: 'Please fill all fields with a valid email address.'
      });
      return;
    }

    setIsSending(true);
    setStatus(null);

    const sentAt = new Date();
    const formattedSentAt = sentAt.toLocaleString('en-IN', {
      dateStyle: 'full',
      timeStyle: 'long'
    });
    const formattedTime = sentAt.toLocaleTimeString('en-IN', {
      timeStyle: 'long'
    });

    const templateParams = {
      from_name: name,
      from_email: email,
      reply_to: email,
      subject,
      message: `${message}\n\n---\nSent at: ${formattedSentAt}`,
      to_email: EMAILJS_CONFIG.targetEmail,
      to_name: PERSONAL_INFO.name,
      sent_at: formattedSentAt,
      sent_iso: sentAt.toISOString(),
      sent_date: sentAt.toLocaleDateString('en-IN', {
        dateStyle: 'full'
      }),
      time: formattedTime,
      sent_time: formattedTime
    };

    try {
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        templateParams,
        { publicKey: EMAILJS_CONFIG.publicKey }
      );
    } catch (err) {
      console.error('EmailJS delivery error:', err);
      setIsSending(false);
      const mailtoUrl = `mailto:${EMAILJS_CONFIG.targetEmail}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

      setStatus({
        type: 'fallback',
        text: 'Could not send directly right now. Use your email app below to send instantly:',
        mailtoUrl
      });
      if (onShowToast) onShowToast('Mailto fallback ready.');
      return;
    }

    setIsSending(false);
    setForm({ name: '', email: '', subject: '', message: '' });
    setStatus({
      type: 'success',
      text: `Thanks, ${name}! Your message has been sent successfully.`
    });
    try {
      playPulseBoom();
    } catch {}
    if (onShowToast) onShowToast('Message sent successfully!');
  };

  const statusStyle =
    status?.type === 'error'
      ? { borderColor: '#ef4444', color: '#f87171' }
      : status?.type === 'fallback'
        ? { borderColor: '#f59e0b', color: '#fbbf24' }
        : { borderColor: '#10b981', color: '#34d399' };

  return (
    <section
      id="dispatch"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-24 scroll-mt-24 reveal"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
        <div>
          <span
            className="font-mono-tech text-xs uppercase tracking-widest font-semibold"
            style={{ color: 'var(--accent)' }}
          >
            04 / Dispatch
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-1.5 tracking-tight">
            Let&apos;s build something solid.
          </h2>
        </div>

        <span
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-mono-tech w-max"
          style={{
            borderColor: 'rgba(16,185,129,0.4)',
            background: 'rgba(16,185,129,0.1)',
            color: '#34d399'
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 status-dot" />
          Direct Inbox Connected
        </span>
      </div>

      <div className="grid lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-3">
          <div className="glass-card rounded-2xl p-5 space-y-4">
            <div>
              <div
                className="font-mono-tech text-[11px] uppercase tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                Direct Email
              </div>
              <div className="flex items-center justify-between gap-2 mt-1">
                <span className="text-sm font-semibold truncate">
                  {PERSONAL_INFO.email}
                </span>
                <button
                  id="copyEmailBtn"
                  type="button"
                  onClick={handleCopyClick}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-mono-tech shrink-0 transition hover:opacity-80"
                  style={
                    copied
                      ? {
                          borderColor: 'rgba(16,185,129,0.5)',
                          color: '#34d399',
                          background: 'rgba(16,185,129,0.12)'
                        }
                      : {
                          borderColor: 'var(--border-strong)',
                          color: 'var(--accent)',
                          background: 'var(--accent-soft)'
                        }
                  }
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" /> Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <div
              className="border-t pt-4"
              style={{ borderColor: 'var(--border)' }}
            >
              <div
                className="font-mono-tech text-[11px] uppercase tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                Phone
              </div>
              <a
                href={PERSONAL_INFO.phoneHref}
                className="inline-flex items-center gap-2 mt-1 text-sm font-semibold hover:underline"
              >
                <Phone className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                {PERSONAL_INFO.phone}
              </a>
            </div>

            <div
              className="border-t pt-4"
              style={{ borderColor: 'var(--border)' }}
            >
              <div
                className="font-mono-tech text-[11px] uppercase tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                Location &amp; Status
              </div>
              <p className="text-sm mt-1">{PERSONAL_INFO.location}</p>
              <p className="text-xs font-mono-tech mt-0.5 text-emerald-400">
                Open to full-time SDE / Frontend / Full-Stack roles
              </p>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5 flex items-center justify-between gap-3">
            <div>
              <div className="font-semibold text-sm">Profiles</div>
              <div
                className="text-xs font-mono-tech mt-0.5"
                style={{ color: 'var(--text-muted)' }}
              >
                GitHub &amp; LinkedIn
              </div>
            </div>
            <div className="flex gap-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 rounded-xl border text-xs font-mono-tech inline-flex items-center gap-1.5 hover:opacity-80"
                style={{ borderColor: 'var(--border)' }}
              >
                <GithubIcon className="w-3.5 h-3.5" /> GitHub
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 rounded-xl border text-xs font-mono-tech inline-flex items-center gap-1.5 hover:opacity-80"
                style={{ borderColor: 'var(--border)' }}
              >
                <LinkedinIcon className="w-3.5 h-3.5" /> LinkedIn
              </a>
            </div>
          </div>
        </div>

        <form
          id="contactForm"
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 glass-card rounded-3xl p-6 space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="cName"
                className="block text-xs font-mono-tech mb-1.5"
                style={{ color: 'var(--text-muted)' }}
              >
                Your Name
              </label>
              <input
                id="cName"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Recruiter / Hiring Manager"
                className="v3-input w-full px-3.5 py-2.5 rounded-xl border bg-transparent text-sm"
                style={{ borderColor: 'var(--border)' }}
              />
            </div>

            <div>
              <label
                htmlFor="cEmail"
                className="block text-xs font-mono-tech mb-1.5"
                style={{ color: 'var(--text-muted)' }}
              >
                Your Email
              </label>
              <input
                id="cEmail"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@company.com"
                className="v3-input w-full px-3.5 py-2.5 rounded-xl border bg-transparent text-sm"
                style={{ borderColor: 'var(--border)' }}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="cSubject"
              className="block text-xs font-mono-tech mb-1.5"
              style={{ color: 'var(--text-muted)' }}
            >
              Subject
            </label>
            <input
              id="cSubject"
              type="text"
              required
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              placeholder="Frontend / Full-Stack Opportunity"
              className="v3-input w-full px-3.5 py-2.5 rounded-xl border bg-transparent text-sm"
              style={{ borderColor: 'var(--border)' }}
            />
          </div>

          <div>
            <label
              htmlFor="cMsg"
              className="block text-xs font-mono-tech mb-1.5"
              style={{ color: 'var(--text-muted)' }}
            >
              Message
            </label>
            <textarea
              id="cMsg"
              rows={4}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Share role details, timeline, or project idea..."
              className="v3-input w-full px-3.5 py-2.5 rounded-xl border bg-transparent text-sm resize-none"
              style={{ borderColor: 'var(--border)' }}
            />
          </div>

          {status && (
            <div
              id="formStatus"
              role="status"
              aria-live="polite"
              className="text-xs font-mono-tech p-3 rounded-xl border flex flex-wrap items-center justify-between gap-2"
              style={statusStyle}
            >
              <span>{status.text}</span>
              {status.mailtoUrl && (
                <a
                  href={status.mailtoUrl}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg accent-btn font-semibold text-[11px]"
                >
                  Open Mail <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span
              className="text-[11px] font-mono-tech"
              style={{ color: 'var(--text-muted)' }}
            >
              Delivered straight to Rahul&apos;s inbox.
            </span>
            <button
              type="submit"
              disabled={isSending}
              className="accent-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm disabled:opacity-75 disabled:cursor-not-allowed"
            >
              {isSending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending…</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Dispatch</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
