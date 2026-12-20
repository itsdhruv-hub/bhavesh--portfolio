import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './simplePreloader.css';

export default function SimplePreloader({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let rafId;
    const minDuration = 1150;
    const startTime = performance.now();
    let pageLoaded = document.readyState === 'complete';

    const onLoad = () => {
      pageLoaded = true;
    };
    window.addEventListener('load', onLoad, { once: true });

    const tick = (now) => {
      const elapsed = now - startTime;
      const timeRatio = Math.min(1, elapsed / minDuration);
      const eased = 1 - Math.pow(1 - timeRatio, 3);
      const cap = pageLoaded || elapsed > 2400 ? 100 : 94;
      const nextVal = Math.min(cap, Math.round(eased * 100));

      setProgress(nextVal);

      if (nextVal >= 100) {
        setTimeout(() => setVisible(false), 220);
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('load', onLoad);
    };
  }, []);

  const circumference = 2 * Math.PI * 44;
  const dashOffset = circumference * (1 - progress / 100);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          className="bv-preloader"
          role="status"
          aria-live="polite"
          aria-label="Loading Bhavesh Vagh Portfolio"
          initial={{ y: '0%', opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          <div className="bv-pre-glow" aria-hidden="true" />

          <div className="bv-pre-center">
            <motion.div
              className="bv-pre-crest"
              initial={{ opacity: 0, scale: 0.86 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <svg className="bv-pre-ring" viewBox="0 0 100 100" aria-hidden="true">
                <circle
                  cx="50"
                  cy="50"
                  r="44"
                  fill="none"
                  stroke="rgba(236, 192, 117, 0.14)"
                  strokeWidth="2"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="44"
                  fill="none"
                  stroke="url(#bvSimpleGold)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  transform="rotate(-90 50 50)"
                />
                <defs>
                  <linearGradient id="bvSimpleGold" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#f3c87b" />
                    <stop offset="100%" stopColor="#b87424" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="bv-pre-letter">BV</span>
            </motion.div>

            <motion.div
              className="bv-pre-brand"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <strong>BHAVESH VAGH</strong>
              <span>GRAPHIC &amp; UI/UX DESIGNER · &apos;26</span>
            </motion.div>

            <div className="bv-pre-bar-wrap">
              <div className="bv-pre-bar">
                <span
                  className="bv-pre-bar-fill"
                  style={{ transform: `scaleX(${progress / 100})` }}
                />
              </div>
              <span className="bv-pre-pct">
                {String(progress).padStart(2, '0')}
                <small>%</small>
              </span>
            </div>
          </div>

          <div className="bv-pre-foot">
            <span>LOADING PORTFOLIO</span>
            <span>INDIA · 2026</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
