import React, { useState, useEffect, useRef, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Sparkles,
  Palette,
  Award,
  Flame,
  Heart,
  Zap,
  BookOpen,
  Building2,
  Share2,
  CreditCard,
  FileText,
  Image as ImageIcon,
  PlayCircle,
  Film,
  Layers,
  Play,
  Pause,
  Volume2,
  VolumeX,
  X,
  Expand,
} from 'lucide-react';

// Featured & Print Projects
import projAnimalPro from './assets/iamges/IMAGES/WhatsApp Image 2026-12-20 at 7.51.35 PM.jpeg';
import projSamratGold from './assets/iamges/IMAGES/WhatsApp Image 2026-12-20 at 7.50.06 PM (1).jpeg';
import projFunEnza from './assets/iamges/IMAGES/WhatsApp Image 2026-12-20 at 7.50.06 PM.jpeg';
import projWesternBooth from './assets/iamges/IMAGES/WhatsApp Image 2026-12-20 at 7.50.07 PM.jpeg';
import projDextroDelight from './assets/iamges/IMAGES/WhatsApp Image 2026-12-20 at 7.50.07 PM (1).jpeg';

// Newest Print, Stationery & Poster Projects
import projDrikonCard from './assets/iamges/WhatsApp Image 2026-12-21 at 10.57.40 PM.jpeg';
import projDrikonLetterhead from './assets/iamges/image copy 9.png';
import projDextroPoster from './assets/iamges/WhatsApp Image 2026-12-21 at 11.03.00 PM.jpeg';

// Brand Identity & Logo Projects
import projLogoCollage from './assets/iamges/image copy 7.png';
import projPurpleGecko from './assets/iamges/IMAGES/image.png';
import projJisara from './assets/iamges/IMAGES/image copy.png';
import projMarwadi from './assets/iamges/IMAGES/image copy 4.png';
import projVB from './assets/iamges/IMAGES/image copy 2.png';
import projGanesh from './assets/iamges/IMAGES/image copy 3.png';

// Real Video, AI & Motion Graphics Projects
import videoEditingVid from './assets/iamges/video editing.mp4';
import aiVideoVid from './assets/iamges/ai.mp4';
import motionGraphicsVid from './assets/iamges/motion .mp4';

import './projects.css';

// Faceted 3D Ruby / Magenta Gemstone Corner
function GemstoneCorner({ position = 'tl' }) {
  const transforms = {
    tl: 'rotate(0deg)',
    tr: 'rotate(90deg)',
    br: 'rotate(180deg)',
    bl: 'rotate(270deg)',
  };

  return (
    <svg
      className={`gemstone-corner gem-${position}`}
      style={{ transform: transforms[position] }}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <polygon points="0,0 40,0 26,14 14,26 0,40" fill="#4c0519" opacity="0.9" />
      <polygon points="4,4 36,4 26,14 14,14" fill="#fb7185" />
      <polygon points="4,4 14,14 14,26 4,36" fill="#f43f5e" />
      <polygon points="14,14 26,14 20,20" fill="#fff1f2" />
      <polygon points="14,14 20,20 14,26" fill="#fecdd3" />
      <polygon points="26,14 36,4 36,36 20,20" fill="#e11d48" />
      <polygon points="14,26 20,20 36,36 4,36" fill="#be123c" />
      <line x1="4" y1="4" x2="20" y2="20" stroke="#ffffff" strokeWidth="1.2" opacity="0.8" />
      <line x1="36" y1="4" x2="20" y2="20" stroke="#fecdd3" strokeWidth="0.8" opacity="0.6" />
    </svg>
  );
}

// All 17 Real Final Projects (Designs, Print, Logos & Real Videos)
const allProjectsList = [
  // --- Featured & Print Designs (8) ---
  {
    id: 'animal-pro',
    group: 'designs',
    featured: true,
    type: 'image',
    category: 'Packaging & Key Visual',
    catIcon: Zap,
    title: 'Animal Pro',
    desc: 'High-impact fiery energy drink bottle packaging, bull mascot illustration, and dramatic lightning product visual.',
    image: projAnimalPro,
    bg: '#140202',
    fit: 'cover',
  },
  {
    id: 'drikon-card',
    group: 'designs',
    featured: true,
    isNew: true,
    type: 'image',
    category: 'Visiting Card Design',
    catIcon: CreditCard,
    title: 'Drikon Infratech',
    desc: 'Double-sided executive business card combining crisp corporate hierarchy, service icons & dynamic blue-orange geometry.',
    image: projDrikonCard,
    bg: '#ececeb',
    fit: 'contain',
  },
  {
    id: 'drikon-letterhead',
    group: 'designs',
    featured: true,
    isNew: true,
    type: 'image',
    category: 'Letterhead Design',
    catIcon: FileText,
    title: 'Drikon Letterhead',
    desc: 'Official A4 corporate letterhead synced to the Drikon Infratech brand identity with skyline artwork & contact bar.',
    image: projDrikonLetterhead,
    bg: '#eef2f7',
    fit: 'contain',
  },
  {
    id: 'dextro-poster',
    group: 'designs',
    featured: true,
    isNew: true,
    type: 'image',
    category: 'Product Poster Design',
    catIcon: ImageIcon,
    title: 'Dextro Delight BHT',
    desc: 'High-impact 25kg product campaign poster pairing bold typography, purity badges & realistic kraft bag mockup.',
    image: projDextroPoster,
    bg: '#1c441c',
    fit: 'contain',
  },
  {
    id: 'samrat-gold',
    group: 'designs',
    featured: true,
    type: 'image',
    category: 'Brochure & Catalogue',
    catIcon: BookOpen,
    title: 'Samrat Gold',
    desc: 'Luxury multi-page jewellery catalogue crafted under the theme “Elegance Designed for Generations.”',
    image: projSamratGold,
    bg: '#b4b4b4',
    fit: 'contain',
  },
  {
    id: 'western-booth',
    group: 'designs',
    featured: true,
    type: 'image',
    category: 'Exhibition Booth 3D',
    catIcon: Building2,
    title: 'Western Electrotrans',
    desc: 'Complete 3D corporate exhibition stall featuring timeline storytelling walls, product displays, and reception branding.',
    image: projWesternBooth,
    bg: '#ffffff',
    fit: 'contain',
  },
  {
    id: 'dextro-delight',
    group: 'designs',
    featured: true,
    type: 'image',
    category: 'Social & Packaging',
    catIcon: Share2,
    title: 'Dextro Delight',
    desc: 'High-converting social media campaign post featuring Salt PVD kraft pouch mockup and bold brand typography.',
    image: projDextroDelight,
    bg: '#2c5825',
    fit: 'contain',
  },
  {
    id: 'funenza',
    group: 'designs',
    featured: true,
    type: 'image',
    category: 'Neon Brand Identity',
    catIcon: Sparkles,
    title: 'FunEnza',
    desc: 'Vibrant electric-neon wordmark and geometric triangle crest (“Let’s Play Big”) styled on dark brick.',
    image: projFunEnza,
    bg: '#16181c',
    fit: 'cover',
  },

  // --- Videos, AI & Motion Graphics (3) ---
  {
    id: 'video-editing',
    group: 'videos',
    featured: true,
    isNew: true,
    type: 'video',
    category: 'Video Editing',
    catIcon: PlayCircle,
    title: 'Video Editing Showcase',
    desc: 'Rhythmic cuts, cinematic color grading & dynamic sound pacing built for high-retention brand reels and promos.',
    videoSrc: videoEditingVid,
    bg: '#080c14',
  },
  {
    id: 'ai-videos',
    group: 'videos',
    featured: true,
    isNew: true,
    type: 'video',
    category: 'AI Video Production',
    catIcon: Sparkles,
    title: 'AI Video Commercial',
    desc: 'Next-gen generative AI storytelling blending art direction, visual consistency & cinematic motion workflows.',
    videoSrc: aiVideoVid,
    bg: '#0d0818',
  },
  {
    id: 'motion-graphics',
    group: 'videos',
    featured: true,
    isNew: true,
    type: 'video',
    category: 'Motion Graphics',
    catIcon: Film,
    title: 'Motion Graphics Reel',
    desc: 'Fluid kinetic typography, logo stingers & animated visual systems bringing static brands to life.',
    videoSrc: motionGraphicsVid,
    bg: '#08121e',
  },

  // --- Brand Identity & Logos (6) ---
  {
    id: 'logo-collection',
    group: 'logos',
    featured: false,
    isNew: true,
    type: 'image',
    category: 'Logo Collection',
    catIcon: Layers,
    title: 'Brand Logo Showcase',
    desc: 'Curated identity sheet featuring Shree Ganesh, FunEnza, Purple Gecko, Jisara Essence, Marwadi Milan & VB Creative.',
    image: projLogoCollage,
    bg: '#f2f2f4',
    fit: 'contain',
  },
  {
    id: 'purple-gecko',
    group: 'logos',
    featured: false,
    type: 'image',
    category: 'Brand Identity',
    catIcon: Palette,
    title: 'Purple Gecko',
    desc: 'Bold 3D geometric brand identity and mascot wordmark built around the tagline “Where your brand climbs higher.”',
    image: projPurpleGecko,
    bg: '#e7e6e5',
    fit: 'contain',
  },
  {
    id: 'jisara-essence',
    group: 'logos',
    featured: false,
    type: 'image',
    category: 'Luxury Monogram',
    catIcon: Award,
    title: 'Jisara Essence',
    desc: 'Elegant triangular crest monogram and embossed typography crafted for an elevated lifestyle and wellness brand.',
    image: projJisara,
    bg: '#dcdcdb',
    fit: 'contain',
  },
  {
    id: 'marwadi-milan',
    group: 'logos',
    featured: false,
    type: 'image',
    category: 'Illustrated Brand',
    catIcon: Heart,
    title: 'Marwadi Milan',
    desc: 'Warm traditional Rajasthani mascot illustration and custom decorative script created for a matrimonial platform.',
    image: projMarwadi,
    bg: '#ffffff',
    fit: 'contain',
  },
  {
    id: 'vb-creative',
    group: 'logos',
    featured: false,
    type: 'image',
    category: 'Mascot Logo',
    catIcon: Sparkles,
    title: 'VB Creative Monogram',
    desc: 'Clever negative-space monogram blending the VB initials with a sleek bow-tie cat silhouette in vivid violet.',
    image: projVB,
    bg: '#ffffff',
    fit: 'contain',
  },
  {
    id: 'shree-ganesh',
    group: 'logos',
    featured: false,
    type: 'image',
    category: 'Devotional Brand',
    catIcon: Flame,
    title: 'Shree Ganesh',
    desc: 'High-contrast golden display typography paired with a minimalist red Lord Ganesha line-art mark on obsidian black.',
    image: projGanesh,
    bg: '#000000',
    fit: 'contain',
  },
];

const FILTERS = [
  { id: 'all', label: 'All Works', count: allProjectsList.length },
  { id: 'designs', label: 'Print & Designs', count: allProjectsList.filter((p) => p.group === 'designs').length },
  { id: 'videos', label: 'Videos & Motion', count: allProjectsList.filter((p) => p.group === 'videos').length },
  { id: 'logos', label: 'Brand Logos', count: allProjectsList.filter((p) => p.group === 'logos').length },
];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeIdx, setActiveIdx] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [previewIdx, setPreviewIdx] = useState(null);
  const [sideOffset, setSideOffset] = useState(345);

  const projectsList = useMemo(() => {
    if (activeFilter === 'all') return allProjectsList;
    return allProjectsList.filter((p) => p.group === activeFilter);
  }, [activeFilter]);

  const total = projectsList.length;
  const currentProject = projectsList[activeIdx];

  useEffect(() => {
    const updateOffset = () => {
      const w = window.innerWidth;
      if (w < 1024) setSideOffset(230);
      else if (w < 1280) setSideOffset(290);
      else setSideOffset(345);
    };
    updateOffset();
    window.addEventListener('resize', updateOffset);
    return () => window.removeEventListener('resize', updateOffset);
  }, []);

  const sectionRef = useRef(null);
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const [scrollDir, setScrollDir] = useState('down');

  const nextProject = () => setActiveIdx((prev) => (prev + 1) % total);
  const prevProject = () => setActiveIdx((prev) => (prev - 1 + total) % total);

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    setActiveIdx(0);
    setPreviewIdx(null);
    setIsMuted(true);
  };

  useEffect(() => {
    setIsMuted(true);
  }, [activeIdx, isSectionVisible, previewIdx]);

  useEffect(() => {
    let lastY = window.scrollY;
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > lastY + 5) setScrollDir('down');
      else if (currentY < lastY - 5) setScrollDir('up');
      lastY = currentY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsSectionVisible(entry.isIntersecting),
      { threshold: 0.18 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (
      !isAutoPlay ||
      isHovered ||
      !isSectionVisible ||
      previewIdx !== null ||
      currentProject?.type === 'video'
    ) {
      return undefined;
    }
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, 4800);
    return () => clearInterval(interval);
  }, [isAutoPlay, isHovered, isSectionVisible, previewIdx, total, currentProject?.type]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (previewIdx !== null) {
        if (e.key === 'Escape') setPreviewIdx(null);
        if (e.key === 'ArrowRight') setPreviewIdx((p) => (p + 1) % total);
        if (e.key === 'ArrowLeft') setPreviewIdx((p) => (p - 1 + total) % total);
        return;
      }
      if (e.key === 'ArrowRight') nextProject();
      if (e.key === 'ArrowLeft') prevProject();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewIdx, total]);

  const entryY = scrollDir === 'down' ? 220 : -220;
  const entryRotX = scrollDir === 'down' ? 32 : -32;
  const activePreview = previewIdx !== null ? projectsList[previewIdx] : null;

  return (
    <section className="projects-showcase-section" id="work" ref={sectionRef}>
      <div className="mystic-ambient-mist" />
      <div className="mystic-pulse-orb orb-left" />
      <div className="mystic-pulse-orb orb-right" />

      <div className="mystic-embers-layer">
        <span className="ember e1">✦</span>
        <span className="ember e2">✧</span>
        <span className="ember e3">◈</span>
        <span className="ember e4">✦</span>
        <span className="ember e5">✧</span>
      </div>

      <div className="projects-inner-container">
        <div className="projects-header" style={{ marginBottom: 34 }}>
          <motion.span
            className="portfolio-kicker"
            initial={{ opacity: 0, y: 14 }}
            animate={isSectionVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.8 }}
          >
            PORTFOLIO · {String(allProjectsList.length).padStart(2, '0')} WORKS
          </motion.span>

          <motion.div
            className="projects-title-row"
            initial={{ opacity: 0, y: 24 }}
            animate={isSectionVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.9, delay: 0.1 }}
          >
            <span className="bracket-accent">›</span>
            <h2 className="projects-main-title">My Projects</h2>
            <span className="bracket-accent">‹</span>
          </motion.div>

          <motion.p
            className="projects-subtitle"
            initial={{ opacity: 0, y: 18 }}
            animate={isSectionVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            Packaging, print stationery, posters, brand logos, video editing, AI commercials &amp; motion graphics crafted by Bhavesh Vagh.
          </motion.p>

          {/* Compact Filter Pills */}
          <div className="projects-filter-tabs" role="tablist" aria-label="Filter projects">
            {FILTERS.map((f) => {
              const isSelected = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`proj-filter-pill ${isSelected ? 'is-active' : ''}`}
                  onClick={() => handleFilterChange(f.id)}
                >
                  <span>{f.label}</span>
                  <small>{String(f.count).padStart(2, '0')}</small>
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="coverflow-stage"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="coverflow-track">
            {projectsList.map((project, idx) => {
              let offset = idx - activeIdx;
              if (offset > Math.floor(total / 2)) offset -= total;
              if (offset < -Math.floor(total / 2)) offset += total;

              const isMiddle = offset === 0;
              const isLeft = offset === -1;
              const isRight = offset === 1;
              const isHidden = Math.abs(offset) > 1;

              let xPos = 0;
              let scale = 0.85;
              let rotY = 0;
              let zIndex = 5;
              let targetOpacity = 0.72;
              const cardDelay = isMiddle ? 0.2 : isLeft ? 0.08 : 0.34;

              if (isMiddle) {
                xPos = 0;
                scale = 1.09;
                rotY = 0;
                zIndex = 20;
                targetOpacity = 1;
              } else if (isLeft) {
                xPos = -sideOffset;
                scale = 0.86;
                rotY = 14;
                zIndex = 8;
                targetOpacity = 0.74;
              } else if (isRight) {
                xPos = sideOffset;
                scale = 0.86;
                rotY = -14;
                zIndex = 8;
                targetOpacity = 0.74;
              } else {
                xPos = offset < 0 ? -620 : 620;
                targetOpacity = 0;
                scale = 0.6;
              }

              const indexStr = `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

              return (
                <motion.div
                  key={`${activeFilter}-${project.id}`}
                  className={`coverflow-card ${isMiddle ? 'card-center-big' : 'card-side-back'}`}
                  onClick={() => {
                    if (isLeft) prevProject();
                    else if (isRight) nextProject();
                    else if (isMiddle) setPreviewIdx(idx);
                  }}
                  initial={false}
                  animate={
                    isSectionVisible
                      ? {
                          x: xPos,
                          y: 0,
                          scale,
                          rotateX: 0,
                          rotateY: rotY,
                          opacity: targetOpacity,
                          zIndex,
                        }
                      : {
                          x: xPos,
                          y: entryY,
                          scale: scale * 0.9,
                          rotateX: entryRotX,
                          rotateY: rotY,
                          opacity: 0,
                          zIndex,
                        }
                  }
                  transition={{
                    duration: 1.05,
                    delay: isSectionVisible ? cardDelay : 0,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    pointerEvents: isHidden ? 'none' : 'auto',
                  }}
                >
                  <div className="gemstone-card-frame">
                    <GemstoneCorner position="tl" />
                    <GemstoneCorner position="tr" />
                    <GemstoneCorner position="bl" />
                    <GemstoneCorner position="br" />

                    <div className="frame-bevel-top" />
                    <div className="frame-bevel-bottom" />
                    <div className="frame-side-tab tab-left" />
                    <div className="frame-side-tab tab-right" />

                    <div className="card-top-index-pill">
                      <span>{indexStr}</span>
                    </div>

                    <div className="card-inner-canvas">
                      {/* Real Project Artwork / Video Frame */}
                      <div
                        className="card-screen-wrap"
                        style={{
                          background: project.bg,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: project.type === 'video' || project.fit === 'cover' ? 0 : 12,
                        }}
                      >
                        {project.type === 'video' ? (
                          <>
                            <video
                              key={
                                isMiddle && isSectionVisible && previewIdx === null
                                  ? `${project.id}-active`
                                  : `${project.id}-idle`
                              }
                              src={project.videoSrc}
                              muted={isMiddle ? isMuted : true}
                              autoPlay={isMiddle && isSectionVisible && previewIdx === null}
                              loop={isMiddle}
                              playsInline
                              preload="metadata"
                              style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'contain',
                                display: 'block',
                                pointerEvents: 'none',
                              }}
                            />
                            {!isMiddle && (
                              <div className="card-video-play-overlay" aria-hidden="true">
                                <span className="card-video-play-ring">
                                  <Play size={20} fill="currentColor" />
                                </span>
                              </div>
                            )}
                            <span className="card-video-badge">
                              <Play size={8} fill="currentColor" /> VIDEO
                            </span>
                            {isMiddle && (
                              <button
                                type="button"
                                className="card-mute-btn"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setIsMuted((m) => !m);
                                }}
                                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                                title={isMuted ? 'Unmute audio' : 'Mute audio'}
                              >
                                {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                                <span>{isMuted ? 'Sound' : 'Mute'}</span>
                              </button>
                            )}
                          </>
                        ) : (
                          <>
                            <img
                              src={project.image}
                              alt={project.title}
                              style={{
                                width: '100%',
                                height: '100%',
                                objectFit: project.fit === 'cover' ? 'cover' : 'contain',
                                display: 'block',
                              }}
                              draggable={false}
                            />
                            {project.isNew ? (
                              <span className="card-new-badge">NEW</span>
                            ) : (
                              project.featured && (
                                <span className="card-featured-badge">FEATURED</span>
                              )
                            )}
                          </>
                        )}
                      </div>

                      <div className="card-meta-wrap">
                        <div className="category-pill-tag">
                          <project.catIcon size={13} className="pill-icon" />
                          <span>{project.category}</span>
                        </div>

                        <h3 className="project-title-text">{project.title}</h3>
                        <p className="project-desc-text">{project.desc}</p>

                        <div className="project-actions-row">
                          <div className="icon-btns-group">
                            <button
                              type="button"
                              className="circle-act-btn"
                              aria-label={project.type === 'video' ? `Play ${project.title}` : `Expand ${project.title}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                setPreviewIdx(idx);
                              }}
                              style={{ cursor: 'pointer' }}
                            >
                              {project.type === 'video' ? <Play size={14} /> : <Expand size={14} />}
                            </button>
                          </div>

                          <span className="actions-divider" />

                          <button
                            type="button"
                            className="view-project-link"
                            onClick={(e) => {
                              e.stopPropagation();
                              setPreviewIdx(idx);
                            }}
                            style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                          >
                            <span>{project.type === 'video' ? 'Watch Video' : 'View Project'}</span>
                            <ArrowRight size={15} className="arrow-svg" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className={`card-floor-depth-shadow ${isMiddle ? 'shadow-middle-big' : ''}`} />
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          className="carousel-controls-bar"
          initial={{ opacity: 0, y: 20 }}
          animate={isSectionVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.9, delay: 0.5 }}
        >
          <button
            className="carousel-nav-btn btn-prev"
            onClick={prevProject}
            aria-label="Previous Project"
          >
            <span className="btn-icon-box"><ChevronLeft size={16} /></span>
            <span className="btn-label-text">PREVIOUS</span>
          </button>

          <div className="carousel-center-ctrls">
            <div className="carousel-dashes-track">
              {projectsList.map((_, i) => (
                <button
                  key={i}
                  className={`dash-pill ${activeIdx === i ? 'dash-active' : ''}`}
                  onClick={() => setActiveIdx(i)}
                  aria-label={`Jump to project ${i + 1}`}
                />
              ))}
            </div>

            <span className="carousel-mobile-counter">
              {String(activeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>

            <button
              className="autoplay-toggle-btn"
              onClick={() => setIsAutoPlay(!isAutoPlay)}
              title={isAutoPlay ? 'Pause Auto-Rotation' : 'Resume Auto-Rotation'}
              aria-label={isAutoPlay ? 'Pause Auto-Rotation' : 'Resume Auto-Rotation'}
            >
              {isAutoPlay ? <Pause size={12} /> : <Play size={12} />}
              <span
                className="autoplay-status-dot"
                style={{ background: isAutoPlay ? '#ec4899' : '#6b7280' }}
              />
            </button>
          </div>

          <button
            className="carousel-nav-btn btn-next"
            onClick={nextProject}
            aria-label="Next Project"
          >
            <span className="btn-label-text">NEXT</span>
            <span className="btn-icon-box"><ChevronRight size={16} /></span>
          </button>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox Preview for Real Projects & Videos */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activePreview && (
              <motion.div
                className="proj-lb-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setPreviewIdx(null)}
                role="dialog"
                aria-modal="true"
                aria-label={activePreview.title}
              >
                <motion.div
                  className="proj-lb-panel"
                  initial={{ opacity: 0, scale: 0.92, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    className="proj-lb-close"
                    onClick={() => setPreviewIdx(null)}
                    aria-label="Close preview"
                  >
                    <X size={18} />
                  </button>

                  <div
                    className={`proj-lb-media ${activePreview.type === 'video' ? 'is-video-media' : ''}`}
                    style={{ background: activePreview.bg }}
                  >
                    {activePreview.type === 'video' ? (
                      <video
                        key={activePreview.id}
                        src={activePreview.videoSrc}
                        controls
                        autoPlay
                        playsInline
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'contain',
                          display: 'block',
                        }}
                      />
                    ) : (
                      <img
                        src={activePreview.image}
                        alt={activePreview.title}
                        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                      />
                    )}

                    <button
                      type="button"
                      className="proj-lb-arrow is-left"
                      onClick={() => setPreviewIdx((p) => (p - 1 + total) % total)}
                      aria-label="Previous project"
                    >
                      <ChevronLeft size={19} />
                    </button>
                    <button
                      type="button"
                      className="proj-lb-arrow is-right"
                      onClick={() => setPreviewIdx((p) => (p + 1) % total)}
                      aria-label="Next project"
                    >
                      <ChevronRight size={19} />
                    </button>
                  </div>

                  <div style={{ padding: '0 6px 4px', color: '#f7efff' }}>
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 11, fontWeight: 800, fontVariantNumeric: 'tabular-nums', letterSpacing: 1.8, color: '#f472b6' }}>
                      {String(previewIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} · {activePreview.category.toUpperCase()}
                    </span>
                    <h3 style={{ margin: '4px 0', fontSize: 22, fontFamily: 'Space Grotesk, sans-serif' }}>
                      {activePreview.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: 13.5, color: '#c4b5cc', lineHeight: 1.55 }}>
                      {activePreview.desc}
                    </p>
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
