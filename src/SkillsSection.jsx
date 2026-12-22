import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  PenTool,
  BookOpen,
  Package,
  CreditCard,
  FileText,
  PlayCircle,
  Image as ImageIcon,
  Sparkles,
  Film,
  Building2,
  ChevronLeft,
  ChevronRight,
  Expand,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';

// Real Project Artwork & Videos
import logoCollageImg from './assets/iamges/image copy 7.png';
import samratBrochureImg from './assets/iamges/image copy 8.png';
import animalProImg from './assets/iamges/IMAGES/WhatsApp Image 2026-12-20 at 7.51.35 PM.jpeg';
import drikonCardImg from './assets/iamges/WhatsApp Image 2026-12-21 at 10.57.40 PM.jpeg';
import drikonLetterheadImg from './assets/iamges/image copy 9.png';
import dextroPosterImg from './assets/iamges/WhatsApp Image 2026-12-21 at 11.03.00 PM.jpeg';
import westernBoothImg from './assets/iamges/IMAGES/WhatsApp Image 2026-12-20 at 7.50.07 PM.jpeg';
import videoEditingVid from './assets/iamges/video editing.mp4';
import aiVideoVid from './assets/iamges/ai.mp4';
import motionGraphicsVid from './assets/iamges/motion .mp4';
import './skillsSection.css';

const CAPABILITIES = [
  {
    id: 'logo',
    num: '01',
    title: 'Logo Design',
    short: 'Logo Design',
    tag: 'IDENTITY',
    desc: 'Brand marks & identity systems — Shree Ganesh, FunEnza, Purple Gecko, Jisara Essence, Marwadi Milan & VB Creative.',
    deliverables: ['6+ Live Brands', 'Monograms', 'Brand Identity'],
    icon: PenTool,
    type: 'photo',
    image: logoCollageImg,
    fit: 'contain',
    bg: '#f2f2f4',
    tint: '#e6e8ef',
    accent: '#1e3a5f',
    lightNum: true,
  },
  {
    id: 'brochure',
    num: '02',
    title: 'Brochure Design',
    short: 'Brochure',
    tag: 'EDITORIAL',
    desc: 'Samrat Gold Jewellery luxury catalogue & structured multi-page spreads crafted for print and digital.',
    deliverables: ['Samrat Gold', 'CMYK Print', 'Grid Layout'],
    icon: BookOpen,
    type: 'photo',
    image: samratBrochureImg,
    fit: 'contain',
    bg: '#b5b5b5',
    tint: '#e9e1d6',
    accent: '#8a5a2b',
    lightNum: true,
  },
  {
    id: 'packaging',
    num: '03',
    title: 'Product Packaging',
    short: 'Packaging',
    tag: 'PACKAGING',
    desc: 'Animal Pro energy drink bottle packaging, custom mascot art & bold dramatic key visuals built for shelf impact.',
    deliverables: ['Animal Pro', 'Label Design', '3D Mockups'],
    icon: Package,
    type: 'photo',
    image: animalProImg,
    fit: 'cover',
    bg: '#160202',
    tint: '#ebd9ce',
    accent: '#8c4a2f',
  },
  {
    id: 'visiting-card',
    num: '04',
    title: 'Visiting Card Design',
    short: 'Visiting Card',
    tag: 'STATIONERY',
    desc: 'Drikon Infratech double-sided executive business card blending crisp corporate hierarchy, icons & bold geometry.',
    deliverables: ['Drikon Infratech', 'Double-Sided', 'Print Master'],
    icon: CreditCard,
    type: 'photo',
    image: drikonCardImg,
    fit: 'contain',
    bg: '#ececeb',
    tint: '#e1e8f2',
    accent: '#0f4c9c',
    lightNum: true,
  },
  {
    id: 'letterhead',
    num: '05',
    title: 'Letterhead Design',
    short: 'Letterhead',
    tag: 'CORPORATE',
    desc: 'Drikon Infratech official A4 corporate letterhead matching the brand identity with skyline artwork & contact bar.',
    deliverables: ['Drikon Infratech', 'A4 CMYK', 'Brand Sync'],
    icon: FileText,
    type: 'photo',
    image: drikonLetterheadImg,
    fit: 'contain',
    bg: '#eef2f7',
    tint: '#e0e9f5',
    accent: '#0f4c9c',
    lightNum: true,
  },
  {
    id: 'video',
    num: '06',
    title: 'Video Editing',
    short: 'Video Editing',
    tag: 'POST-PRODUCTION',
    desc: 'Rhythmic cuts, color grading & sound pacing shaped into high-retention brand reels and promo edits.',
    deliverables: ['Color Grade', 'Reels & Ads', 'Sound Sync'],
    icon: PlayCircle,
    type: 'video',
    videoSrc: videoEditingVid,
    bg: '#080c14',
    tint: '#d9e0ea',
    accent: '#254166',
  },
  {
    id: 'poster',
    num: '07',
    title: 'Poster Design',
    short: 'Poster Design',
    tag: 'CAMPAIGNS',
    desc: 'Dextro Delight BHT 25kg product campaign poster pairing bold typography, feature badges & realistic kraft mockup.',
    deliverables: ['Dextro Delight', 'Product Poster', 'Print & Social'],
    icon: ImageIcon,
    type: 'photo',
    image: dextroPosterImg,
    fit: 'contain',
    bg: '#1c441c',
    tint: '#d8e6df',
    accent: '#1f5343',
  },
  {
    id: 'ai-videos',
    num: '08',
    title: 'AI Videos',
    short: 'AI Videos',
    tag: 'GEN-AI STUDIO',
    desc: 'Next-gen AI storytelling fusing art direction with cinematic generative film workflows.',
    deliverables: ['AI Commercials', 'Concept Film', '4K Upscale'],
    icon: Sparkles,
    type: 'video',
    videoSrc: aiVideoVid,
    bg: '#0d0818',
    tint: '#e4dcee',
    accent: '#563078',
  },
  {
    id: 'motion',
    num: '09',
    title: 'Motion Graphics',
    short: 'Motion GFX',
    tag: 'ANIMATION',
    desc: 'Fluid kinetic type, logo stingers & animated brand systems that bring static identities to life.',
    deliverables: ['Logo Reveals', 'Kinetic Type', 'Explainers'],
    icon: Film,
    type: 'video',
    videoSrc: motionGraphicsVid,
    bg: '#08121e',
    tint: '#d8e4e8',
    accent: '#1f4f63',
  },
  {
    id: 'exhibition',
    num: '10',
    title: 'Exhibition Stall 3D',
    short: 'Exhibition 3D',
    tag: 'BOOTH DESIGN',
    desc: 'Western Electrotrans corporate 3D trade-show stall featuring timeline storytelling walls & product displays.',
    deliverables: ['Western Booth', '3D Pavilion', 'Print Panels'],
    icon: Building2,
    type: 'photo',
    image: westernBoothImg,
    fit: 'contain',
    bg: '#f7f7f7',
    tint: '#e6e2da',
    accent: '#233246',
    lightNum: true,
  },
];

function PanelVisual({ item, isMuted }) {
  if (item.type === 'video') {
    return (
      <div className="skp-visual skp-vis-realvideo" style={{ backgroundColor: item.bg || '#080c14' }}>
        <video
          key={item.id}
          src={item.videoSrc}
          className="skp-real-video"
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="metadata"
        />
      </div>
    );
  }

  const isContain = item.fit === 'contain';
  return (
    <div
      className={`skp-visual skp-vis-photo ${isContain ? 'is-contained' : ''}`}
      style={{ backgroundColor: item.bg || '#111c2b' }}
    >
      <img
        src={item.image}
        alt={item.title}
        className={isContain ? 'skp-photo-contain' : 'skp-photo-cover'}
        draggable={false}
      />
    </div>
  );
}

export default function SkillsSection({ stateClass = '', isActive = true, onPreviewChange }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [previewItem, setPreviewItem] = useState(null);

  const current = CAPABILITIES[activeIdx];
  const isPreviewOpen = previewItem !== null;

  useEffect(() => {
    if (!isActive) {
      setPreviewItem(null);
      setIsMuted(true);
    }
  }, [isActive]);

  useEffect(() => {
    if (onPreviewChange) {
      onPreviewChange(isPreviewOpen);
    }
  }, [isPreviewOpen, onPreviewChange]);

  useEffect(() => {
    if (!isActive || isPaused || isPreviewOpen || current.type === 'video') return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CAPABILITIES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isActive, isPaused, isPreviewOpen, current.type]);

  const closePreview = useCallback(() => setPreviewItem(null), []);

  useEffect(() => {
    if (!isPreviewOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        closePreview();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [isPreviewOpen, closePreview]);

  const step = (delta) =>
    setActiveIdx((prev) => (prev + delta + CAPABILITIES.length) % CAPABILITIES.length);

  return (
    <section
      className={`sp-slide sp-slide-skills ${stateClass}`}
      aria-label="Skills and Projects"
      aria-hidden={!isActive}
      style={{
        '--sk-tint': current.tint,
        '--sk-accent': current.accent,
      }}
    >
      {/* Calm Color-Fading Ambient Background */}
      <div className="skp-bg-fade" aria-hidden="true" />

      <div
        className="skp-deck-shell"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Masthead */}
        <header className="skp-masthead">
          <div className="skp-mast-left">
            <span className="skp-kicker">03 / SKILLS &amp; PROJECTS</span>
            <h2 className="skp-headline">
              Skills &amp; <em>Projects.</em>
            </h2>
          </div>

          <div className="skp-mast-right">
            <span className="skp-counter">
              <strong>{current.num}</strong>
              <span>/ {String(CAPABILITIES.length).padStart(2, '0')}</span>
            </span>
            <div className="skp-nav-pair">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous skill and project"
              >
                <ChevronLeft size={16} strokeWidth={2.2} />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next skill and project"
              >
                <ChevronRight size={16} strokeWidth={2.2} />
              </button>
            </div>
          </div>
        </header>

        {/* Full-Width Expanding Vertical Accordion Pillars */}
        <div className="skp-accordion" role="tablist" aria-label="Skills and projects accordion">
          {CAPABILITIES.map((item, idx) => {
            const Icon = item.icon;
            const expanded = idx === activeIdx;
            const isContainPhoto = item.type === 'photo' && item.fit === 'contain';

            return (
              <div
                key={item.id}
                role="tab"
                tabIndex={0}
                aria-selected={expanded}
                className={`skp-panel ${expanded ? 'is-expanded' : ''} ${isContainPhoto ? 'has-contained-art' : ''}`}
                style={{ '--p-i': idx }}
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => {
                  if (typeof window !== 'undefined' && window.innerWidth > 900) {
                    setActiveIdx(idx);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIdx(idx);
                  }
                }}
              >
                {/* Collapsed Spine */}
                <div className="skp-spine">
                  <span className="skp-spine-num">{item.num}</span>
                  <span className="skp-spine-label">{item.short}</span>
                  <span className="skp-spine-icon">
                    <Icon size={16} strokeWidth={2} />
                  </span>
                </div>

                {/* Expanded Showcase Content */}
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      key={`${item.id}-content`}
                      className="skp-open-view"
                      initial={{ opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <PanelVisual item={item} isMuted={isMuted} />
                      <div
                        className={`skp-scrim ${isContainPhoto ? 'is-soft-scrim' : ''} ${item.type === 'video' ? 'is-video-scrim' : ''}`}
                        aria-hidden="true"
                      />

                      <div className="skp-open-top">
                        <span className="skp-open-tag">
                          <Icon size={12} strokeWidth={2.2} />
                          {item.tag}
                        </span>

                        <div className="skp-open-top-right">
                          {item.type === 'video' && (
                            <button
                              type="button"
                              className="skp-expand-btn"
                              onClick={(e) => {
                                e.stopPropagation();
                                setIsMuted((m) => !m);
                              }}
                              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                              title={isMuted ? 'Unmute audio' : 'Mute audio'}
                            >
                              {isMuted ? <VolumeX size={14} strokeWidth={2.2} /> : <Volume2 size={14} strokeWidth={2.2} />}
                              <span>{isMuted ? 'Sound' : 'Mute'}</span>
                            </button>
                          )}
                          {(item.type === 'photo' || item.type === 'video') && (
                            <button
                              type="button"
                              className="skp-expand-btn"
                              onClick={(e) => {
                                e.stopPropagation();
                                setPreviewItem(item);
                              }}
                              aria-label={`View full ${item.title} work`}
                              title={item.type === 'video' ? 'Watch full video' : 'View full image'}
                            >
                              <Expand size={14} strokeWidth={2.2} />
                              <span>{item.type === 'video' ? 'Watch' : 'Full View'}</span>
                            </button>
                          )}
                          <span className={`skp-open-num ${item.lightNum ? 'is-dark-num' : ''}`}>
                            {item.num}
                          </span>
                        </div>
                      </div>

                      <motion.div
                        className="skp-open-bottom"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.42, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <h3>{item.title}</h3>
                        <p>{item.desc}</p>
                        <div className="skp-open-pills">
                          {item.deliverables.map((d) => (
                            <span key={d}>{d}</span>
                          ))}
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Project Image Preview Lightbox */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {previewItem && (
              <motion.div
                className="skp-lb-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                onClick={closePreview}
                onWheel={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label={previewItem.title}
              >
                <motion.div
                  className="skp-lb-panel"
                  initial={{ opacity: 0, scale: 0.92, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 12 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    className="skp-lb-close"
                    onClick={closePreview}
                    aria-label="Close preview"
                  >
                    <X size={18} strokeWidth={2.2} />
                  </button>

                  <div
                    className="skp-lb-media"
                    style={{ backgroundColor: previewItem.bg || '#111c2b' }}
                  >
                    {previewItem.type === 'video' ? (
                      <video
                        src={previewItem.videoSrc}
                        controls
                        autoPlay
                        playsInline
                        className="skp-lb-video"
                      />
                    ) : (
                      <img src={previewItem.image} alt={previewItem.title} />
                    )}
                  </div>

                  <div className="skp-lb-meta">
                    <div>
                      <span className="skp-lb-kicker">
                        {previewItem.num} / {String(CAPABILITIES.length).padStart(2, '0')} · {previewItem.tag}
                      </span>
                      <h3>{previewItem.title}</h3>
                      <p>{previewItem.desc}</p>
                    </div>
                    <span className="skp-lb-hint">ESC to close</span>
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
