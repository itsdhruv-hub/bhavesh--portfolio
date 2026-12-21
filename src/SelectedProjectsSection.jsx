import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';

// 5 New Featured Main Projects
import projAnimalPro from './assets/iamges/IMAGES/WhatsApp Image 2026-12-20 at 7.51.35 PM.jpeg';
import projSamratGold from './assets/iamges/IMAGES/WhatsApp Image 2026-12-20 at 7.50.06 PM (1).jpeg';
import projFunEnza from './assets/iamges/IMAGES/WhatsApp Image 2026-12-20 at 7.50.06 PM.jpeg';
import projWesternBooth from './assets/iamges/IMAGES/WhatsApp Image 2026-12-20 at 7.50.07 PM.jpeg';
import projDextroDelight from './assets/iamges/IMAGES/WhatsApp Image 2026-12-20 at 7.50.07 PM (1).jpeg';

// 5 Brand Identity & Logo Projects
import projPurpleGecko from './assets/iamges/IMAGES/image.png';
import projJisara from './assets/iamges/IMAGES/image copy.png';
import projMarwadi from './assets/iamges/IMAGES/image copy 4.png';
import projVB from './assets/iamges/IMAGES/image copy 2.png';
import projGanesh from './assets/iamges/IMAGES/image copy 3.png';

import './selectedProjects.css';

const ALL_PROJECTS = [
  {
    id: 'animal-pro',
    title: 'Animal Pro',
    subtitle: 'Energy Drink Packaging & Key Visual',
    desc: 'High-impact fiery beverage bottle packaging, bull mascot illustration, and dramatic lightning product visual designed for bold shelf presence.',
    category: 'PACKAGING',
    group: 'featured',
    featured: true,
    image: projAnimalPro,
    bg: '#140202',
    fit: 'cover',
  },
  {
    id: 'samrat-gold',
    title: 'Samrat Gold',
    subtitle: 'Jewellery Brochure & Catalogue',
    desc: 'Luxury multi-page jewellery catalogue and editorial layout created for Samrat Gold under the theme “Elegance Designed for Generations.”',
    category: 'BROCHURE',
    group: 'featured',
    featured: true,
    image: projSamratGold,
    bg: '#b4b4b4',
    fit: 'contain',
  },
  {
    id: 'funenza',
    title: 'FunEnza',
    subtitle: 'Neon Brand Identity & Logo',
    desc: 'Vibrant electric-neon wordmark and geometric triangle crest (“Let’s Play Big”) styled with realistic glowing signage on dark brick.',
    category: 'BRAND IDENTITY',
    group: 'featured',
    featured: true,
    image: projFunEnza,
    bg: '#16181c',
    fit: 'cover',
  },
  {
    id: 'western-booth',
    title: 'Western Electrotrans',
    subtitle: '3D Exhibition Stall & Branding',
    desc: 'Complete corporate trade-show pavilion design featuring timeline storytelling walls, product panels, and reception branding.',
    category: 'EXHIBITION 3D',
    group: 'featured',
    featured: true,
    image: projWesternBooth,
    bg: '#ffffff',
    fit: 'contain',
  },
  {
    id: 'dextro-delight',
    title: 'Dextro Delight',
    subtitle: 'Salt PVD Social & Pouch Creative',
    desc: 'Conversion-focused social media campaign post blending earthy kraft packaging mockup, bold typography, and product highlights.',
    category: 'SOCIAL & PACK',
    group: 'featured',
    featured: true,
    image: projDextroDelight,
    bg: '#2c5825',
    fit: 'contain',
  },
  {
    id: 'purple-gecko',
    title: 'Purple Gecko',
    subtitle: '3D Brand Identity & Logo',
    desc: 'Bold 3D geometric brand identity and mascot wordmark built around the tagline “Where your brand climbs higher.”',
    category: 'LOGO DESIGN',
    group: 'logos',
    featured: false,
    image: projPurpleGecko,
    bg: '#e7e6e5',
    fit: 'contain',
  },
  {
    id: 'jisara-essence',
    title: 'Jisara Essence',
    subtitle: 'Luxury Monogram & Logo',
    desc: 'Elegant triangular crest monogram and embossed typography crafted for an elevated lifestyle and wellness brand.',
    category: 'LUXURY LOGO',
    group: 'logos',
    featured: false,
    image: projJisara,
    bg: '#dcdcdb',
    fit: 'contain',
  },
  {
    id: 'marwadi-milan',
    title: 'Marwadi Milan',
    subtitle: 'Illustrated Brand Mascot Logo',
    desc: 'Warm traditional Rajasthani mascot illustration and custom decorative script created for a matrimonial platform.',
    category: 'ILLUSTRATION',
    group: 'logos',
    featured: false,
    image: projMarwadi,
    bg: '#ffffff',
    fit: 'contain',
  },
  {
    id: 'vb-creative',
    title: 'VB Creative',
    subtitle: 'Negative-Space Mascot Logo',
    desc: 'Clever negative-space monogram blending the VB initials with a sleek bow-tie cat silhouette in vivid violet.',
    category: 'MASCOT LOGO',
    group: 'logos',
    featured: false,
    image: projVB,
    bg: '#ffffff',
    fit: 'contain',
  },
  {
    id: 'shree-ganesh',
    title: 'Shree Ganesh',
    subtitle: 'Devotional Brand Typography',
    desc: 'High-contrast golden display typography paired with a minimalist red Lord Ganesha line-art mark on obsidian black.',
    category: 'BRAND MARK',
    group: 'logos',
    featured: false,
    image: projGanesh,
    bg: '#000000',
    fit: 'contain',
  },
];

const FILTERS = [
  { id: 'all', label: 'All Projects', count: ALL_PROJECTS.length },
  { id: 'featured', label: 'Featured', count: ALL_PROJECTS.filter((p) => p.group === 'featured').length },
  { id: 'logos', label: 'Brand Logos', count: ALL_PROJECTS.filter((p) => p.group === 'logos').length },
];

export default function SelectedProjectsSection({ stateClass = '', isActive = true, onPreviewChange }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [previewIdx, setPreviewIdx] = useState(null);

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') return ALL_PROJECTS;
    return ALL_PROJECTS.filter((p) => p.group === activeFilter);
  }, [activeFilter]);

  const isPreviewOpen = previewIdx !== null;
  const activePreview = isPreviewOpen ? visibleProjects[previewIdx] : null;

  useEffect(() => {
    if (!isActive) {
      setPreviewIdx(null);
    }
  }, [isActive]);

  useEffect(() => {
    if (onPreviewChange) {
      onPreviewChange(isPreviewOpen);
    }
  }, [isPreviewOpen, onPreviewChange]);

  const closePreview = useCallback(() => setPreviewIdx(null), []);

  const stepPreview = useCallback(
    (delta) => {
      setPreviewIdx((prev) => {
        if (prev === null) return null;
        return (prev + delta + visibleProjects.length) % visibleProjects.length;
      });
    },
    [visibleProjects.length]
  );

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

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    setPreviewIdx(null);
  };

  return (
    <section
      className={`sp-slide sp-slide-work ${stateClass}`}
      aria-label="Selected Projects"
      aria-hidden={!isActive}
    >
      <div className="sp-work-stage">
        {/* Clean Editorial Header + Filter Segmented Tabs */}
        <header className="sp-work-topbar">
          <div className="sp-work-head">
            <div className="sp-work-kicker">
              <span className="sp-work-kicker-bar" />
              <span>03 / PORTFOLIO · {String(ALL_PROJECTS.length).padStart(2, '0')} WORKS</span>
            </div>
            <h2 className="sp-work-title">
              Selected <span>Projects</span>
            </h2>
          </div>

          <div className="sp-work-filters" role="tablist" aria-label="Filter projects">
            {FILTERS.map((f) => {
              const isSelected = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`sp-wf-btn ${isSelected ? 'is-active' : ''}`}
                  onClick={() => handleFilterChange(f.id)}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="spWorkFilterPill"
                      className="sp-wf-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="sp-wf-label">{f.label}</span>
                  <span className="sp-wf-count">{String(f.count).padStart(2, '0')}</span>
                </button>
              );
            })}
          </div>
        </header>

        {/* Professional Balanced Showcase Grid */}
        <div
          className={`sp-proj-grid ${activeFilter !== 'all' ? 'is-filtered' : ''}`}
          aria-live="polite"
        >
          {visibleProjects.map((project, idx) => (
            <article
              key={project.id}
              className="sp-proj-card"
              style={{ '--tile-i': idx }}
              onClick={() => setPreviewIdx(idx)}
              role="button"
              tabIndex={0}
              aria-label={`View ${project.title} — ${project.subtitle}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setPreviewIdx(idx);
                }
              }}
            >
              <div className="sp-proj-media" style={{ backgroundColor: project.bg }}>
                <img
                  src={project.image}
                  alt={`${project.title} — ${project.subtitle}`}
                  className={`sp-proj-img ${project.fit === 'cover' ? 'is-cover' : 'is-contain'}`}
                  draggable={false}
                />

                <span className="sp-proj-num">{String(idx + 1).padStart(2, '0')}</span>
                {project.featured && <span className="sp-proj-new">FEATURED</span>}

                <span className="sp-proj-hover-icon" aria-hidden="true">
                  <Expand size={14} strokeWidth={2.3} />
                </span>
              </div>

              <div className="sp-proj-meta">
                <span className="sp-proj-cat">{project.category}</span>
                <h3 className="sp-proj-name">{project.title}</h3>
                <p className="sp-proj-sub">{project.subtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Crisp Fullscreen Lightbox Preview rendered in document.body */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activePreview && (
              <motion.div
                className="sp-lightbox-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.24 }}
                onClick={closePreview}
                onWheel={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label={activePreview.title}
              >
                <motion.div
                  className="sp-lightbox-panel"
                  initial={{ opacity: 0, scale: 0.92, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 14 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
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

                  <div className="sp-lb-image-wrap" style={{ backgroundColor: activePreview.bg }}>
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activePreview.id}
                        src={activePreview.image}
                        alt={activePreview.title}
                        className="sp-lb-image"
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.02 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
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
                        {String(previewIdx + 1).padStart(2, '0')} / {String(visibleProjects.length).padStart(2, '0')} · {activePreview.category}
                      </span>
                      <h3 className="sp-lb-title">{activePreview.title}</h3>
                      <p className="sp-lb-sub">{activePreview.desc}</p>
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
