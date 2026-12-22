import React, { useState } from 'react';
import {
  ArrowUpRight,
  Mail,
  Phone,
  Copy,
  Check,
  Sparkles,
  MessageCircle,
} from 'lucide-react';
import './contactSection.css';

const PHONE_DISPLAY = '+91 70161 18430';
const PHONE_RAW = '+917016118430';
const EMAIL = 'bvagh222@gmail.com';

const SOCIAL_LINKS = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@vagh_296',
    href: 'https://www.instagram.com/vagh_296?knvt=MTExeThnYzNyanBucg==',
    accent: '#e1306c',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <defs>
          <linearGradient id="ctIgGrad" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="50%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
        </defs>
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="none" stroke="url(#ctIgGrad)" strokeWidth="2.1" />
        <circle cx="12" cy="12" r="4.1" fill="none" stroke="url(#ctIgGrad)" strokeWidth="2" />
        <circle cx="17.2" cy="6.8" r="1.25" fill="url(#ctIgGrad)" />
      </svg>
    ),
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'bhavesh-vagh',
    href: 'https://www.linkedin.com/in/bhavesh-vagh-3512b03a3',
    accent: '#0a66c2',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#0a66c2" />
        <path
          d="M8.1 10.2v6.1M8.1 7.7v.01M11.6 16.3v-3.5a2.1 2.1 0 0 1 4.2 0v3.5M11.6 10.2v6.1"
          stroke="#ffffff"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'bhavesh.vagh',
    href: 'https://www.facebook.com/bhavesh.vagh.197508?mibextid=ZbWKwL',
    accent: '#1877f2',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#1877f2" />
        <path
          d="M15.3 8.2h-1.6c-.9 0-1.2.4-1.2 1.2v1.6h2.7l-.35 2.6h-2.35V20H9.8v-6.4H7.7V11h2.1V9c0-2.1 1.3-3.3 3.2-3.3.9 0 1.7.07 2.3.14v2.36z"
          fill="#ffffff"
        />
      </svg>
    ),
  },
];

export default function ContactSection({ stateClass = '', isActive = true, onSwitchToAnimated }) {
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = (value, key) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <section
      className={`sp-slide sp-slide-contact ${stateClass}`}
      aria-label="Contact"
      aria-hidden={!isActive}
    >
      {/* Clean Minimal Dark Studio Canvas with Subtle Breathing Color Wash */}
      <div className="ct-bg-aura" aria-hidden="true">
        <span className="ct-orb ct-orb-1" />
        <span className="ct-orb ct-orb-2" />
        <div className="ct-grid-lines" />
      </div>

      <div className="ct-bento-shell">
        {/* TOP HEADER ROW */}
        <header className="ct-hero-row">
          <div className="ct-hero-left">
            <div className="ct-kicker-row">
              <span className="ct-kicker">04 / CONTACT</span>
              <span className="ct-live-pill">
                <i /> Available for Projects
              </span>
            </div>
            <h2 className="ct-heading">
              Let&rsquo;s build something <span>extraordinary.</span>
            </h2>
          </div>

          <button
            type="button"
            className="ct-anime-cta"
            onClick={onSwitchToAnimated}
          >
            <Sparkles size={15} strokeWidth={2.2} />
            <span>Open Anime Portfolio</span>
            <ArrowUpRight size={16} strokeWidth={2.3} />
          </button>
        </header>

        {/* 2-COLUMN UNIQUE BENTO GRID */}
        <div className="ct-bento-grid">
          {/* CARD 1: DIRECT CONTACT */}
          <article className="ct-card ct-card-direct">
            <div className="ct-card-label">DIRECT LINE</div>
            <h3 className="ct-card-heading">Reach Bhavesh Directly</h3>
            <p className="ct-card-desc">
              For freelance design, branding, packaging, video editing, or full-time opportunities.
            </p>

            <div className="ct-direct-list">
              <div className="ct-direct-item">
                <a href={`tel:${PHONE_RAW}`} className="ct-direct-link">
                  <span className="ct-direct-icon">
                    <Phone size={16} strokeWidth={2.1} />
                  </span>
                  <div className="ct-direct-text">
                    <small>PHONE / CALL</small>
                    <strong>{PHONE_DISPLAY}</strong>
                  </div>
                </a>
                <button
                  type="button"
                  className={`ct-copy-btn ${copiedKey === 'phone' ? 'is-copied' : ''}`}
                  onClick={() => handleCopy(PHONE_RAW, 'phone')}
                  aria-label="Copy phone number"
                  title="Copy number"
                >
                  {copiedKey === 'phone' ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>

              <div className="ct-direct-item">
                <a href={`mailto:${EMAIL}`} className="ct-direct-link">
                  <span className="ct-direct-icon">
                    <Mail size={16} strokeWidth={2.1} />
                  </span>
                  <div className="ct-direct-text">
                    <small>EMAIL</small>
                    <strong>{EMAIL}</strong>
                  </div>
                </a>
                <button
                  type="button"
                  className={`ct-copy-btn ${copiedKey === 'email' ? 'is-copied' : ''}`}
                  onClick={() => handleCopy(EMAIL, 'email')}
                  aria-label="Copy email address"
                  title="Copy email"
                >
                  {copiedKey === 'email' ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>
            </div>

            <a
              className="ct-whatsapp-btn"
              href="https://wa.me/917016118430"
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} strokeWidth={2.2} />
              <span>Chat on WhatsApp</span>
              <ArrowUpRight size={16} strokeWidth={2.3} className="ct-wa-arrow" />
            </a>
          </article>

          {/* CARD 2: SOCIAL CHANNELS */}
          <article className="ct-card ct-card-social">
            <div className="ct-card-label">SOCIAL &amp; PROFILES</div>
            <h3 className="ct-card-heading">Follow &amp; Connect</h3>

            <div className="ct-social-stack">
              {SOCIAL_LINKS.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  className="ct-soc-row"
                  style={{ '--soc-accent': soc.accent }}
                >
                  <span className="ct-soc-icon">{soc.icon}</span>
                  <div className="ct-soc-meta">
                    <strong>{soc.name}</strong>
                    <small>{soc.handle}</small>
                  </div>
                  <ArrowUpRight size={17} strokeWidth={2.2} className="ct-soc-arrow" />
                </a>
              ))}
            </div>

            <div className="ct-card-foot">
              <span>INDIA · AVAILABLE WORLDWIDE</span>
              <span>© 2026 BHAVESH VAGH</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
