import React, { useState, useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import projPurpleGecko from './assets/iamges/IMAGES/image.png';
import projJisara from './assets/iamges/IMAGES/image copy.png';
import projVB from './assets/iamges/IMAGES/image copy 2.png';
import projGanesh from './assets/iamges/IMAGES/image copy 3.png';
import projMarwadi from './assets/iamges/IMAGES/image copy 4.png';
import './selectedProjects.css';

const MOSAIC_PROJECTS = [
  {
    id: 'purple-gecko',
    title: 'Purple Gecko',
    subtitle: '3D Brand Identity & Logo',
    category: 'BRAND IDENTITY',
    image: projPurpleGecko,
    bg: '#e8e7e6',
    layout: { x: 0, y: 12, w: 34, h: 42 },
  },
  {
    id: 'jisara-essence',
    title: 'Jisara Essence',
    subtitle: 'Luxury Monogram & Logo',
    category: 'LUXURY LOGO',
    image: projJisara,
    bg: '#dcdcdb',
    layout: { x: 35.8, y: 2, w: 28.4, h: 52 },
  },
  {
    id: 'marwadi-milan',
    title: 'Marwadi Milan',
    subtitle: 'Illustrated Brand Mascot Logo',
    category: 'ILLUSTRATED BRAND',
    image: projMarwadi,
    bg: '#ffffff',
    layout: { x: 66, y: 6, w: 34, h: 48 },
  },
  {
    id: 'vb-creative',
    title: 'VB Creative Monogram',
    subtitle: 'Negative-Space Mascot Logo',
    category: 'MASCOT LOGO',
    image: projVB,
    bg: '#ffffff',
    layout: { x: 10, y: 57.5, w: 34, h: 40 },
  },
  {
    id: 'shree-ganesh',
    title: 'Shree Ganesh',
    subtitle: 'Devotional Brand Typography',
    category: 'BRAND MARK',
    image: projGanesh,
    bg: '#000000',
    layout: { x: 46, y: 57.5, w: 46, h: 40 },
  },
];

export default function SelectedProjectsSection({ stateClass = '', isActive = true, onPreviewChange }) {
  const [hoveredId, setHoveredId] = useState(null);
  const [previewIdx, setPreviewIdx] = useState(null);

  const isPreviewOpen = previewIdx !== null;
  const activePreview = isPreviewOpen ? MOSAIC_PROJECTS[previewIdx] : null;

  useEffect(() => {
    if (!isActive) {
      setHoveredId(null);
      setPreviewIdx(null);
    }
  }, [isActive]);

  useEffect(() => {
    if (onPreviewChange) {
      onPreviewChange(isPreviewOpen);
    }
  }, [isPreviewOpen, onPreviewChange]);

  const closePreview = useCallback(() => setPreviewIdx(null), []);

  const stepPreview = useCallback((delta) => {
    setPreviewIdx((prev) => {
      if (prev === null) return null;
      return (prev + delta + MOSAIC_PROJECTS.length) % MOSAIC_PROJECTS.length;
    });
  }, []);

  // Keyboard navigation while lightbox preview is open
  useEffect(() => {
    if (!isPreviewOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        closePreview();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        e.stopPropagation();
        stepPreview(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        e.stopPropagation();
        stepPreview(-1);
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [isPreviewOpen, closePreview, stepPreview]);

  const hasHover = hoveredId !== null;

  return (
    <section
      className={`sp-slide sp-slide-work ${stateClass}`}
      aria-label="Selected Projects"
      aria-hidden={!isActive}
    >
      <div className="sp-work-stage">
        {/* Left Editorial Column: Top Heading + Interactive Index + Bottom Title */}
        <aside className="sp-work-left-col">
          <header className="sp-work-head">
            <div className="sp-work-kicker">
              <span className="sp-work-kicker-bar" />
              <span>03 / PORTFOLIO</span>
            </div>
            <h2 className="sp-work-title">
              Selected <span>Projects</span>
            </h2>
            <p className="sp-work-sub">HOVER TO FOCUS · CLICK TO VIEW</p>
          </header>

          {/* Interactive Project Index List (synced cleanly with mosaic tiles) */}
          <div
            className="sp-work-index"
            aria-label="Project categories"
            onMouseLeave={() => setHoveredId(null)}
          >
            {MOSAIC_PROJECTS.map((project, idx) => {
              const isFocused = hoveredId === project.id;
              return (
                <button
                  type="button"
                  key={project.id}
                  className={`sp-work-idx-item ${isFocused ? 'is-focused' : ''}`}
                  style={{ '--idx-i': idx }}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onFocus={() => setHoveredId(project.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={() => setPreviewIdx(idx)}
                >
                  <span className="sp-work-idx-num">0{idx + 1}</span>
                  <span className="sp-work-idx-name">{project.title}</span>
                  <span className="sp-work-idx-dot" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </aside>

        {/* Asymmetric Mosaic Gallery */}
        <div
          className={`sp-mosaic-board ${hasHover ? 'has-focus' : ''}`}
          onMouseLeave={() => setHoveredId(null)}
        >
          {/* 8 Asymmetric Mosaic Tiles — Solid Focus Spotlight (no disappearing tiles or flicker) */}
          {MOSAIC_PROJECTS.map((project, idx) => {
            const { x, y, w, h } = project.layout;
            const isFocused = hoveredId === project.id;

            return (
              <figure
                key={project.id}
                className={`sp-mosaic-tile ${isFocused ? 'is-focused' : ''} ${hasHover && !isFocused ? 'is-dimmed' : ''}`}
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  width: `${w}%`,
                  height: `${h}%`,
                  '--tile-i': idx,
                }}
                onMouseEnter={() => setHoveredId(project.id)}
                onClick={() => setPreviewIdx(idx)}
                role="button"
                tabIndex={0}
                aria-label={`View ${project.title}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setPreviewIdx(idx);
                  }
                }}
              >
                <div className="sp-mosaic-tile-card" style={{ background: project.bg }}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="sp-mosaic-base-img"
                    draggable={false}
                  />
                  <div className="sp-tile-overlay">
                    <span className="sp-tile-cat">0{idx + 1} · {project.category}</span>
                    <div className="sp-tile-info">
                      <strong>{project.subtitle}</strong>
                      <span className="sp-tile-expand" aria-hidden="true">
                        <Expand size={13} strokeWidth={2.2} />
                      </span>
                    </div>
                  </div>
                </div>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Crisp Fullscreen Lightbox Preview rendered in document.body so 3D slide transforms never clip it */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activePreview && (
              <motion.div
                className="sp-lightbox-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={closePreview}
                onWheel={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label={activePreview.title}
              >
                <motion.div
                  className="sp-lightbox-panel"
                  initial={{ opacity: 0, scale: 0.9, y: 24, rotateX: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 16, rotateX: -5 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    className="sp-lb-close"
                    onClick={closePreview}
                    aria-label="Close preview"
                  >
                    <X size={18} strokeWidth={2.2} />
                  </button>

                  <div className="sp-lb-image-wrap" style={{ background: activePreview.bg }}>
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activePreview.id}
                        src={activePreview.image}
                        alt={activePreview.title}
                        className="sp-lb-image"
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.02 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </AnimatePresence>

                    <button
                      type="button"
                      className="sp-lb-nav sp-lb-prev"
                      onClick={() => stepPreview(-1)}
                      aria-label="Previous project"
                    >
                      <ChevronLeft size={20} strokeWidth={2.2} />
                    </button>
                    <button
                      type="button"
                      className="sp-lb-nav sp-lb-next"
                      onClick={() => stepPreview(1)}
                      aria-label="Next project"
                    >
                      <ChevronRight size={20} strokeWidth={2.2} />
                    </button>
                  </div>

                  <div className="sp-lb-meta">
                    <div>
                      <span className="sp-lb-kicker">
                        0{previewIdx + 1} / 0{MOSAIC_PROJECTS.length} · {activePreview.category}
                      </span>
                      <h3 className="sp-lb-title">{activePreview.title}</h3>
                      <p className="sp-lb-sub">{activePreview.subtitle}</p>
                    </div>
                    <span className="sp-lb-hint">ESC to close · ← → to browse</span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
