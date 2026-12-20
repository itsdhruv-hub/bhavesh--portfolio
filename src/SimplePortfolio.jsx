import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  User,
  GraduationCap,
  X,
  Sparkles,
} from 'lucide-react';
import SelectedProjectsSection from './SelectedProjectsSection';
import SkillsSection from './SkillsSection';
import ContactSection from './ContactSection';
import heroBannerImg from './assets/iamges/image copy 3.png';
import aboutBgImg from './assets/iamges/background.png';
import animeThumbImg from './assets/iamges/bg about us  copy.png';
import corelLogoImg from './assets/iamges/image copy 4.png';
import './simple.css';

const SLIDES = [
  { id: 'home', num: '01', label: 'Home' },
  { id: 'about', num: '02', label: 'About' },
  { id: 'work', num: '03', label: 'Work' },
  { id: 'skills', num: '04', label: 'Skills' },
  { id: 'contact', num: '05', label: 'Contact' },
];

const EXPERIENCE_LIST = [
  {
    role: 'Graphic Designer',
    org: 'Branding, Print, Packaging & Motion',
    period: '3+ Years Experience',
  },
  {
    role: 'CNC Machine Operator',
    org: 'Precision Production & Technical Workflow',
    period: '2 Years Experience',
  },
  {
    role: 'Amazon Profile Handler',
    org: 'Listings, Visuals & Storefront Management',
    period: 'Active Role',
  },
];

const EDUCATION_LIST = [
  {
    title: 'B.Sc. in Computer Science',
    org: 'Maharaja College, Indore',
    period: '2018 – 2021',
  },
  {
    title: 'UI/UX Design Certification',
    org: 'Google UX Design',
    period: '2022',
  },
  {
    title: 'Advanced Graphic Design',
    org: 'Adobe Certified Professional',
    period: '2021',
  },
];

const SOFTWARES = [
  { id: 'figma', label: 'Figma', type: 'figma', glow: 'rgba(162, 89, 255, 0.36)' },
  { id: 'ps', label: 'Photoshop', code: 'Ps', bg: '#001e36', fg: '#31a8ff', border: '#001e36', glow: 'rgba(49, 168, 255, 0.4)' },
  { id: 'ai', label: 'Illustrator', code: 'Ai', bg: '#330000', fg: '#ff9a00', border: '#ff9a00', glow: 'rgba(255, 154, 0, 0.4)' },
  { id: 'ae', label: 'After Effects', code: 'Ae', bg: '#00005b', fg: '#9999ff', border: '#00005b', glow: 'rgba(153, 153, 255, 0.4)' },
  { id: 'corel', label: 'CorelDRAW', type: 'corel', glow: 'rgba(101, 163, 13, 0.4)' },
];

export default function SimplePortfolio({ onSwitchToAnimated }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideDir, setSlideDir] = useState('next');
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [showAnimePopup, setShowAnimePopup] = useState(false);
  const [popupDismissed, setPopupDismissed] = useState(false);
  const lockRef = useRef(false);
  const viewportRef = useRef(null);
  const resumeCardRef = useRef(null);
  const touchStartRef = useRef({ x: 0, y: 0 });

  // Drop down the unique Anime Portfolio invite shortly after opening
  useEffect(() => {
    if (popupDismissed) return undefined;
    const timer = setTimeout(() => {
      setShowAnimePopup(true);
    }, 1050);
    return () => clearTimeout(timer);
  }, [popupDismissed]);

  const dismissAnimePopup = useCallback(() => {
    setShowAnimePopup(false);
    setPopupDismissed(true);
  }, []);

  const handleOpenAnimated = useCallback(() => {
    setShowAnimePopup(false);
    setPopupDismissed(true);
    onSwitchToAnimated();
  }, [onSwitchToAnimated]);

  const goToSlide = useCallback((idx) => {
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, idx));
    setActiveSlide((prev) => {
      if (prev === clamped) return prev;
      setSlideDir(clamped > prev ? 'next' : 'prev');
      return clamped;
    });
  }, []);

  const stepSlide = useCallback((delta) => {
    if (lockRef.current || isLightboxOpen) return;
    lockRef.current = true;
    setActiveSlide((prev) => {
      const next = Math.max(0, Math.min(SLIDES.length - 1, prev + delta));
      if (next !== prev) {
        setSlideDir(next > prev ? 'next' : 'prev');
      }
      return next;
    });
    setTimeout(() => {
      lockRef.current = false;
    }, 760);
  }, [isLightboxOpen]);

  // Subtle GPU-only ambient cursor light (--mx, --my) without re-renders
  const handlePointerMove = useCallback((e) => {
    if (!viewportRef.current) return;
    const rect = viewportRef.current.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * 100;
    const my = ((e.clientY - rect.top) / rect.height) * 100;
    viewportRef.current.style.setProperty('--mx', `${mx.toFixed(2)}%`);
    viewportRef.current.style.setProperty('--my', `${my.toFixed(2)}%`);
  }, []);

  // Interactive golden spotlight inside the white resume card (zero re-renders)
  const handleResumeCardMove = useCallback((e) => {
    const el = resumeCardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = ((e.clientX - rect.left) / rect.width) * 100;
    const cy = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--cx', `${cx.toFixed(1)}%`);
    el.style.setProperty('--cy', `${cy.toFixed(1)}%`);
  }, []);

  // Mouse wheel / trackpad: vertical or horizontal scroll moves slides Right <-> Left (desktop only)
  useEffect(() => {
    const handleWheel = (e) => {
      if (window.innerWidth <= 900 || isLightboxOpen) return;
      const dominantDelta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(dominantDelta) < 12) return;
      e.preventDefault();
      stepSlide(dominantDelta > 0 ? 1 : -1);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [stepSlide, isLightboxOpen]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isLightboxOpen) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        stepSlide(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        stepSlide(-1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [stepSlide, isLightboxOpen]);

  // Touch swipe support
  const handleTouchStart = (e) => {
    if (isLightboxOpen) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e) => {
    if (isLightboxOpen) return;
    const dx = touchStartRef.current.x - e.changedTouches[0].clientX;
    const dy = touchStartRef.current.y - e.changedTouches[0].clientY;
    // On mobile/tablet, only horizontal swipes switch slides so vertical scrolling inside slides works smoothly
    if (window.innerWidth <= 900) {
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        stepSlide(dx > 0 ? 1 : -1);
      }
      return;
    }
    const dominant = Math.abs(dx) > Math.abs(dy) ? dx : dy;
    if (Math.abs(dominant) > 45) {
      stepSlide(dominant > 0 ? 1 : -1);
    }
  };

  const getSlideStateClass = (idx) => {
    if (idx === activeSlide) return 'is-active';
    return idx < activeSlide ? 'is-before' : 'is-after';
  };

  return (
    <div
      ref={viewportRef}
      className="sp-viewport"
      onPointerMove={handlePointerMove}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top Header with Floating Pill Nav + Gold Scroll Progress */}
      <header className="sp-header">
        <button className="sp-brand" onClick={() => goToSlide(0)}>
          <span className="sp-brand-mark" aria-hidden="true">B</span>
          <span className="sp-brand-text">
            BHAVESH VAGH <span className="sp-brand-year">&apos;26</span>
          </span>
        </button>

        <nav className="sp-nav" aria-label="Primary sections">
          {SLIDES.map((s, idx) => {
            const isItemActive = activeSlide === idx;
            return (
              <button
                key={s.id}
                className={`sp-nav-item ${isItemActive ? 'active' : ''}`}
                onClick={() => goToSlide(idx)}
              >
                {isItemActive && (
                  <motion.span
                    layoutId="spNavPill"
                    className="sp-nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="sp-nav-num">{s.num}</span>
                <span className="sp-nav-label">{s.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sp-header-actions">
          <button
            className={`sp-animated-btn ${showAnimePopup ? 'is-highlighted' : ''}`}
            onClick={handleOpenAnimated}
          >
            <span className="sp-animated-dot" />
            <span className="sp-animated-label-full">See Animated Portfolio</span>
            <span className="sp-animated-label-short">Animated</span>
            <span className="sp-animated-arrow" aria-hidden="true">
              <ArrowRight size={13} strokeWidth={2.4} />
            </span>
          </button>
        </div>

        <motion.div
          className="sp-header-progress"
          initial={false}
          animate={{ scaleX: (activeSlide + 1) / SLIDES.length }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        />
      </header>

      {/* Unique Animated Top Drop-Down Invite for Anime / Animated Portfolio */}
      <AnimatePresence>
        {showAnimePopup && (
          <motion.aside
            className="sp-anime-drop"
            role="dialog"
            aria-label="Anime Portfolio Invitation"
            initial={{ opacity: 0, y: -48, scale: 0.88, rotate: -1.5 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, y: -36, scale: 0.9, rotate: 1 }}
            transition={{ type: 'spring', stiffness: 290, damping: 22, mass: 0.85 }}
          >
            {/* Tether line linking popup up to the header toggle button */}
            <motion.span
              className="sp-anime-drop-tether"
              aria-hidden="true"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              exit={{ scaleY: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />

            <span className="sp-anime-drop-beacon" aria-hidden="true" />

            <button
              type="button"
              className="sp-anime-drop-close"
              onClick={dismissAnimePopup}
              aria-label="Close Anime Portfolio popup"
              title="Dismiss"
            >
              <X size={14} strokeWidth={2.4} />
            </button>

            <div className="sp-anime-drop-body">
              <div className="sp-anime-drop-thumb">
                <img src={animeThumbImg} alt="Anime Portfolio preview" />
                <span className="sp-anime-drop-spark" aria-hidden="true">
                  <Sparkles size={10} strokeWidth={2.5} />
                </span>
              </div>

              <div className="sp-anime-drop-copy">
                <span className="sp-anime-drop-kicker">INTERACTIVE EDITION</span>
                <h3 className="sp-anime-drop-title">Try the Anime Portfolio</h3>
                <p className="sp-anime-drop-text">
                  Dark 3D theme, soundtrack &amp; motion cards.
                </p>
              </div>
            </div>

            <div className="sp-anime-drop-actions">
              <button
                type="button"
                className="sp-anime-drop-cta"
                onClick={handleOpenAnimated}
              >
                <span>Check It Out</span>
                <ArrowRight size={14} strokeWidth={2.4} />
              </button>
              <button
                type="button"
                className="sp-anime-drop-cancel"
                onClick={dismissAnimePopup}
              >
                Not now
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Element-by-Element Slide & Fade Stage */}
      <div className="sp-deck" data-dir={slideDir}>
        {/* SLIDE 01: HERO BANNER */}
        <section
          className={`sp-slide sp-slide-hero ${getSlideStateClass(0)}`}
          aria-label="Home"
          aria-hidden={activeSlide !== 0}
        >
          <div className="sp-hero-layout">
            <div className="sp-hero-banner-wrap">
              <img
                src={heroBannerImg}
                alt="Bhavesh Vagh Portfolio '26"
                className="sp-hero-banner-img"
              />
            </div>

            <div className="sp-hero-footer-strip">
              <div className="sp-hero-role">
                <strong>Graphic &amp; UI/UX Designer</strong>
                <span>India · Available for Select Projects</span>
              </div>

              <div className="sp-hero-cta-group">
                <button className="sp-primary-btn" onClick={() => goToSlide(2)}>
                  Selected Work <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SLIDE 02: ABOUT (Clean Light Full background.png with Soft Fade, No Extra Shapes) */}
        <section
          className={`sp-slide sp-slide-about ${getSlideStateClass(1)}`}
          aria-label="About"
          aria-hidden={activeSlide !== 1}
        >
          {/* Full clean background.png seamlessly lightened & faded */}
          <div className="sp-about-left-bg" aria-hidden="true">
            <img src={aboutBgImg} alt="" className="sp-about-left-img" />
            <div className="sp-about-light-fade" />
          </div>

          <div className="sp-slide-inner sp-about-shell">
            <div className="sp-about-split">
              {/* Left spacer over the hanging ID card */}
              <div className="sp-about-spacer" aria-hidden="true" />

              {/* Right Side: Exact Reference Layout */}
              <div className="sp-about-right-panel">
                {/* TOP INTRO */}
                <div className="sp-about-header-block">
                  <h2 className="sp-im-title">
                    I&rsquo;m <span>Bhavesh</span>
                  </h2>

                  <p className="sp-im-bio">
                    I am a Graphics &amp; UI/UX Designer and I design because I love solving problems, nurturing why, and making things feel right. I build clean, user-centric, and visually impactful designs that turn ideas into real, engaging experiences.
                  </p>
                </div>

                {/* MAIN WHITE CARD */}
                <div
                  ref={resumeCardRef}
                  className="sp-resume-card"
                  onPointerMove={handleResumeCardMove}
                >
                  <span className="sp-rc-sheen" aria-hidden="true" />
                  {/* Column 1: EXPERIENCE */}
                  <div className="sp-resume-col sp-rc-col-1">
                    <div className="sp-skew-badge">
                      <span className="sp-skew-badge-inner">
                        <User size={13} strokeWidth={2.2} />
                        EXPERIENCE
                      </span>
                    </div>

                    <div className="sp-timeline">
                      {EXPERIENCE_LIST.map((item, idx) => (
                        <div
                          className="sp-tl-item"
                          key={item.role}
                          style={{ '--stagger-i': idx }}
                        >
                          <span className="sp-tl-dot" aria-hidden="true" />
                          <div className="sp-tl-title">{item.role}</div>
                          <div className="sp-tl-org">{item.org}</div>
                          <div className="sp-tl-period">{item.period}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Column 2: EDUCATION */}
                  <div className="sp-resume-col sp-rc-col-2">
                    <div className="sp-skew-badge">
                      <span className="sp-skew-badge-inner">
                        <GraduationCap size={14} strokeWidth={2.2} />
                        EDUCATION
                      </span>
                    </div>

                    <div className="sp-timeline">
                      {EDUCATION_LIST.map((item, idx) => (
                        <div
                          className="sp-tl-item"
                          key={item.title}
                          style={{ '--stagger-i': idx }}
                        >
                          <span className="sp-tl-dot" aria-hidden="true" />
                          <div className="sp-tl-title">{item.title}</div>
                          <div className="sp-tl-org">{item.org}</div>
                          <div className="sp-tl-period">{item.period}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Column 3: SOFTWARES (Large Logo Showcase) */}
                  <div className="sp-resume-col sp-resume-col-last sp-rc-col-3">
                    <div className="sp-rc-sw-wrap">
                      <div className="sp-skew-badge">
                        <span className="sp-skew-badge-inner">
                          <Layers size={13} strokeWidth={2.2} />
                          SOFTWARES
                        </span>
                      </div>

                      <div className="sp-sw-grid">
                        {SOFTWARES.map((sw, idx) => (
                          <div
                            className={`sp-sw-tile sp-sw-icon ${idx === SOFTWARES.length - 1 ? 'sp-sw-tile-last' : ''}`}
                            key={sw.id}
                            title={sw.label}
                            style={{ '--sw-i': idx, '--sw-glow': sw.glow }}
                          >
                            {sw.type === 'figma' ? (
                              <span className="sp-sw-logo-box sp-sw-plain">
                                <svg viewBox="0 0 24 24" width="38" height="38" aria-hidden="true">
                                  <path fill="#F24E1E" d="M8.5 3h3.5v6H8.5a3 3 0 1 1 0-6z" />
                                  <path fill="#FF7262" d="M12 3h3.5a3 3 0 1 1 0 6H12V3z" />
                                  <path fill="#A259FF" d="M8.5 9H12v6H8.5a3 3 0 1 1 0-6z" />
                                  <path fill="#1ABCFE" d="M12 12a3 3 0 1 1 6 0 3 3 0 0 1-6 0z" />
                                  <path fill="#0ACF83" d="M8.5 15H12v3a3 3 0 1 1-3.5-3z" />
                                </svg>
                              </span>
                            ) : sw.type === 'corel' ? (
                              <span className="sp-sw-logo-box sp-sw-corel">
                                <img
                                  src={corelLogoImg}
                                  alt="CorelDRAW"
                                  className="sp-sw-corel-img"
                                  draggable={false}
                                />
                              </span>
                            ) : (
                              <span
                                className="sp-sw-logo-box sp-sw-adobe"
                                style={{
                                  backgroundColor: sw.bg,
                                  color: sw.fg,
                                  border: `1.5px solid ${sw.border}`,
                                }}
                              >
                                {sw.code}
                              </span>
                            )}
                            <span className="sp-sw-name">{sw.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SLIDE 03: SELECTED PROJECTS (Asymmetric Mosaic Gallery) */}
        <SelectedProjectsSection
          stateClass={getSlideStateClass(2)}
          isActive={activeSlide === 2}
          onPreviewChange={setIsLightboxOpen}
        />

        {/* SLIDE 04: SKILLS & EXPERTISE */}
        <SkillsSection stateClass={getSlideStateClass(3)} isActive={activeSlide === 3} />

        {/* SLIDE 05: CONTACT */}
        <ContactSection
          stateClass={getSlideStateClass(4)}
          isActive={activeSlide === 4}
          onSwitchToAnimated={onSwitchToAnimated}
        />
      </div>

      {/* Bottom Floating Studio Control Dock */}
      <footer className="sp-bottom-dock">
        <div className="sp-scroll-hint">
          <span className="sp-dock-badge">{SLIDES[activeSlide].num}</span>
          <span className="sp-dock-total">/ 0{SLIDES.length}</span>
          <span className="sp-dock-sep" aria-hidden="true" />
          <span className="sp-dock-section">{SLIDES[activeSlide].label}</span>
          <span className="sp-dock-cue">· Scroll</span>
        </div>

        <div className="sp-dots" role="tablist" aria-label="Slide progress">
          {SLIDES.map((s, idx) => (
            <button
              key={s.id}
              className={`sp-dot ${activeSlide === idx ? 'active' : ''}`}
              onClick={() => goToSlide(idx)}
              aria-label={`Go to ${s.label}`}
            />
          ))}
        </div>

        <div className="sp-arrows">
          <button
            className="sp-arrow-btn"
            onClick={() => goToSlide(activeSlide - 1)}
            disabled={activeSlide === 0}
            aria-label="Previous slide"
          >
            <ChevronLeft size={16} strokeWidth={2.2} />
          </button>
          <span className="sp-arrows-divider" aria-hidden="true" />
          <button
            className="sp-arrow-btn"
            onClick={() => goToSlide(activeSlide + 1)}
            disabled={activeSlide === SLIDES.length - 1}
            aria-label="Next slide"
          >
            <ChevronRight size={16} strokeWidth={2.2} />
          </button>
        </div>
      </footer>
    </div>
  );
}
