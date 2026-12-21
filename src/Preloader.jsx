import React, { useEffect, useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import bhaveshLogo from './assets/iamges/Pirate Skull BHAVESH Logo (1).png';
import projAnimalPro from './assets/iamges/IMAGES/WhatsApp Image 2026-12-20 at 7.51.35 PM.jpeg';
import projSamratGold from './assets/iamges/IMAGES/WhatsApp Image 2026-12-20 at 7.50.06 PM (1).jpeg';
import projFunEnza from './assets/iamges/IMAGES/WhatsApp Image 2026-12-20 at 7.50.06 PM.jpeg';
import projWesternBooth from './assets/iamges/IMAGES/WhatsApp Image 2026-12-20 at 7.50.07 PM.jpeg';
import projDextroDelight from './assets/iamges/IMAGES/WhatsApp Image 2026-12-20 at 7.50.07 PM (1).jpeg';
import './preloader.css';

const PRELOAD_IMAGES = [
  bhaveshLogo,
  projAnimalPro,
  projSamratGold,
  projFunEnza,
  projWesternBooth,
  projDextroDelight,
];

function getStatusMessage(progress) {
  if (progress < 28) return 'SETTING SAIL...';
  if (progress < 58) return 'EXPLORING THE GRAND LINE...';
  if (progress < 88) return 'PREPARING YOUR ADVENTURE...';
  return 'ALMOST THERE...';
}

export default function Preloader({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [scene, setScene] = useState(1); // 1..5 cinematic phases
  const [visible, setVisible] = useState(true);
  const stageRef = useRef(null);
  const finishedRef = useRef(false);

  // Stable particle field (computed once, pure GPU transforms)
  const particles = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        id: i,
        left: `${(i * 37) % 98 + 1}%`,
        top: `${(i * 53) % 92 + 4}%`,
        size: 2 + (i % 4),
        delay: `${(i * 0.27) % 4}s`,
        duration: `${4.5 + (i % 5) * 1.1}s`,
        hue: i % 6 === 0 ? 'orange' : 'cyan',
      })),
    []
  );

  const finishIntro = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setVisible(false);
  };

  // Mouse-driven subtle 3D parallax (desktop pointer only)
  const handlePointerMove = (e) => {
    if (!stageRef.current || window.innerWidth <= 768) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    stageRef.current.style.setProperty('--px', `${(x * 10).toFixed(2)}px`);
    stageRef.current.style.setProperty('--py', `${(y * 7).toFixed(2)}px`);
    stageRef.current.style.setProperty('--rx', `${(-y * 5).toFixed(2)}deg`);
    stageRef.current.style.setProperty('--ry', `${(x * 6).toFixed(2)}deg`);
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Track real application readiness (logo + project images + web fonts + window load)
    let loadedAssets = 0;
    const totalTasks = PRELOAD_IMAGES.length + 2; // + fonts + window load
    let assetRatio = 0;

    const markTask = () => {
      loadedAssets += 1;
      assetRatio = Math.min(1, loadedAssets / totalTasks);
    };

    PRELOAD_IMAGES.forEach((src) => {
      const img = new Image();
      img.onload = markTask;
      img.onerror = markTask;
      img.src = src;
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(markTask).catch(markTask);
    } else {
      markTask();
    }

    let loadHandler;
    if (document.readyState === 'complete') {
      markTask();
    } else {
      loadHandler = () => markTask();
      window.addEventListener('load', loadHandler, { once: true });
    }

    // Scene timeline (total ~4.6s for snappy cinematic pacing, instant on reduced-motion)
    const timers = prefersReduced
      ? [setTimeout(() => setScene(5), 100)]
      : [
          setTimeout(() => setScene(2), 700),  // Energy line reveal
          setTimeout(() => setScene(3), 1350), // Official logo reveal
          setTimeout(() => setScene(4), 2450), // Pirate rope accent
          setTimeout(() => setScene(5), 3550), // Final impact pulse
        ];

    const startTime = performance.now();
    const minDuration = prefersReduced ? 600 : 4550;
    let rafId;
    let displayed = 0;

    const tick = (now) => {
      const elapsed = now - startTime;
      const timelineRatio = Math.min(1, elapsed / minDuration);
      const realRatio = elapsed > 6000 ? 1 : assetRatio;
      const target = Math.round(Math.min(timelineRatio, Math.max(realRatio, timelineRatio * 0.92)) * 100);

      displayed += (target - displayed) * 0.14;
      const rounded = Math.min(100, Math.round(displayed + (target - displayed > 0.4 ? 0.5 : 0)));
      setProgress(rounded);

      if (elapsed >= minDuration && (realRatio >= 1 || elapsed >= 6200) && rounded >= 99) {
        setProgress(100);
        timers.push(setTimeout(finishIntro, 420));
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      timers.forEach(clearTimeout);
      if (loadHandler) window.removeEventListener('load', loadHandler);
    };
  }, []);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          ref={stageRef}
          className={`bv-cinema-loader scene-${scene}`}
          role="status"
          aria-live="polite"
          aria-label="Loading Bhavesh Portfolio"
          onPointerMove={handlePointerMove}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.045,
            filter: 'blur(6px)',
            transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
          }}
        >
          {/* Deep Ocean Atmospheric Background + Animated Fog */}
          <div className="bvl-ocean-bg" aria-hidden="true">
            <div className="bvl-nebula bvl-neb-blue" />
            <div className="bvl-nebula bvl-neb-cyan" />
            <div className="bvl-red-aura" />
            <div className="bvl-fog-band" />
          </div>

          {/* Subtle Animated Ocean Wave Silhouettes */}
          <div className="bvl-waves" aria-hidden="true">
            <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="bvl-wave-svg bvl-wave-back">
              <path d="M0,74 C240,126 480,18 720,76 C960,134 1200,26 1440,80 L1440,160 L0,160 Z" />
            </svg>
            <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="bvl-wave-svg bvl-wave-front">
              <path d="M0,98 C220,52 460,142 720,94 C980,46 1220,132 1440,92 L1440,160 L0,160 Z" />
            </svg>
          </div>

          {/* Floating Energy Particles */}
          <div className="bvl-particles" aria-hidden="true">
            {particles.map((p) => (
              <span
                key={p.id}
                className={`bvl-particle is-${p.hue}`}
                style={{
                  left: p.left,
                  top: p.top,
                  width: p.size,
                  height: p.size,
                  animationDelay: p.delay,
                  animationDuration: p.duration,
                }}
              />
            ))}
          </div>

          {/* Scene 1: Thin Horizontal Electric-Blue Streak */}
          <span className="bvl-intro-streak" aria-hidden="true" />

          {/* CENTER HERO STAGE */}
          <div className="bvl-hero-stage">
            {/* Final Energy Pulse Ring (Scene 5) */}
            <span className="bvl-impact-ring" aria-hidden="true" />

            {/* Top Horizontal Cyan Energy Line (Scene 2) */}
            <div className="bvl-energy-rail bvl-rail-top" aria-hidden="true">
              <span className="bvl-rail-spark" />
            </div>

            {/* Official Logo Container (Original Unmodified Asset + Masked Reveal + Light Sweep) */}
            <div className="bvl-logo-wrap">
              <div className="bvl-logo-mask">
                <img
                  src={bhaveshLogo}
                  alt="BHAVESH"
                  className="bvl-logo-img"
                  draggable={false}
                />
                <span className="bvl-logo-sheen" aria-hidden="true" />
              </div>
              <span className="bvl-logo-floor-shadow" aria-hidden="true" />
            </div>

            {/* Bottom Horizontal Cyan Energy Line (Scene 2) */}
            <div className="bvl-energy-rail bvl-rail-bottom" aria-hidden="true">
              <span className="bvl-rail-spark" />
            </div>

            {/* Scene 4: Animated Curved Pirate Rope Accent Below Logo (separate decorative layer) */}
            <svg
              className="bvl-rope-accent"
              viewBox="0 0 920 72"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="bvlRopeGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#9a3412" />
                  <stop offset="28%" stopColor="#f97316" />
                  <stop offset="52%" stopColor="#fdba74" />
                  <stop offset="78%" stopColor="#ea580c" />
                  <stop offset="100%" stopColor="#7c2d12" />
                </linearGradient>
              </defs>
              {/* Soft shadow cord */}
              <path
                className="bvl-rope-shadow"
                d="M28 24 C170 68, 320 4, 460 40 C600 76, 750 8, 892 34"
                stroke="rgba(0,0,0,0.65)"
                strokeWidth="7"
                strokeLinecap="round"
              />
              {/* Main curved orange pirate rope */}
              <path
                className="bvl-rope-main"
                d="M28 20 C170 64, 320 0, 460 36 C600 72, 750 4, 892 30"
                stroke="url(#bvlRopeGrad)"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              {/* Twisted braid highlight */}
              <path
                className="bvl-rope-braid"
                d="M28 20 C170 64, 320 0, 460 36 C600 72, 750 4, 892 30"
                stroke="#fed7aa"
                strokeWidth="2"
                strokeDasharray="6 10"
                strokeLinecap="round"
              />
            </svg>

            {/* Custom Electric-Blue Loading Progress Indicator */}
            <div className="bvl-loader-ui">
              <div className="bvl-progress-meta">
                <span className="bvl-status-text">{getStatusMessage(progress)}</span>
                <span className="bvl-progress-pct">
                  {String(progress).padStart(2, '0')}
                  <small>%</small>
                </span>
              </div>

              <div className="bvl-progress-track">
                <span
                  className="bvl-progress-fill"
                  style={{ width: `${progress}%` }}
                >
                  <i className="bvl-progress-orb" />
                </span>
              </div>
            </div>
          </div>

          {/* Skip Intro Option */}
          <button
            type="button"
            className="bvl-skip-btn"
            onClick={finishIntro}
          >
            Skip Intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
