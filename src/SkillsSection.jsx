import React, { useState, useEffect } from 'react';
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
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import projBrandstyleImg from './assets/iamges/proj-brandstyle.jpg';
import projBrochureImg from './assets/iamges/proj-brochure.jpg';
import projMasoorImg from './assets/iamges/proj-masoor.jpg';
import projTeaImg from './assets/iamges/proj-tea.jpg';
import videoSceneImg from './assets/iamges/image copy.png';
import './skillsSection.css';

const CAPABILITIES = [
  {
    id: 'logo',
    num: '01',
    title: 'Logo Design',
    short: 'Logo Design',
    tag: 'IDENTITY',
    desc: 'Timeless marks, monograms & identity systems built for lasting recall.',
    deliverables: ['Custom Marks', 'Typography', 'Brand Guide'],
    icon: PenTool,
    type: 'photo',
    image: projBrandstyleImg,
    tint: '#dfe7f1',
    accent: '#1e3a5f',
  },
  {
    id: 'brochure',
    num: '02',
    title: 'Brochure Design',
    short: 'Brochure',
    tag: 'EDITORIAL',
    desc: 'Structured print & digital spreads with sharp grid hierarchy.',
    deliverables: ['Multi-Page', 'CMYK Print', 'Grid Layout'],
    icon: BookOpen,
    type: 'photo',
    image: projBrochureImg,
    tint: '#e9e1d6',
    accent: '#8a5a2b',
  },
  {
    id: 'packaging',
    num: '03',
    title: 'Product Packaging',
    short: 'Packaging',
    tag: 'PACKAGING',
    desc: 'Shelf-ready pouches, boxes & labels engineered for tactile appeal.',
    deliverables: ['Dielines', 'Labels', '3D Mockups'],
    icon: Package,
    type: 'photo',
    image: projMasoorImg,
    tint: '#ebd9ce',
    accent: '#8c4a2f',
  },
  {
    id: 'visiting-card',
    num: '04',
    title: 'Visiting Card Design',
    short: 'Visiting Card',
    tag: 'STATIONERY',
    desc: 'Executive business cards crafted with foil-ready tactile precision.',
    deliverables: ['Double-Sided', 'Spot UV / Foil', 'Print Master'],
    icon: CreditCard,
    type: 'visiting-card-studio',
    tint: '#e6e2da',
    accent: '#233246',
  },
  {
    id: 'letterhead',
    num: '05',
    title: 'Letterhead Design',
    short: 'Letterhead',
    tag: 'CORPORATE',
    desc: 'Cohesive official stationery aligned seamlessly with your brand.',
    deliverables: ['A4 Master', 'Editable Doc', 'Identity Sync'],
    icon: FileText,
    type: 'letterhead-studio',
    tint: '#e2e6ea',
    accent: '#283d54',
  },
  {
    id: 'video',
    num: '06',
    title: 'Video Editing',
    short: 'Video Editing',
    tag: 'POST-PRODUCTION',
    desc: 'Rhythmic cuts, color grading & sound pacing for high-retention reels.',
    deliverables: ['Color Grade', 'Reels & Ads', 'Sound Sync'],
    icon: PlayCircle,
    type: 'video-studio',
    tint: '#d9e0ea',
    accent: '#254166',
  },
  {
    id: 'poster',
    num: '07',
    title: 'Poster Design',
    short: 'Poster Design',
    tag: 'CAMPAIGNS',
    desc: 'Bold key visuals and campaign posters built to command attention.',
    deliverables: ['Event Posters', 'Social Kits', 'Print Banners'],
    icon: ImageIcon,
    type: 'photo',
    image: projTeaImg,
    tint: '#d8e6df',
    accent: '#1f5343',
  },
  {
    id: 'ai-videos',
    num: '08',
    title: 'AI Videos',
    short: 'AI Videos',
    tag: 'GEN-AI STUDIO',
    desc: 'Next-gen AI storytelling fusing art direction with generative film.',
    deliverables: ['AI Commercials', 'Concept Film', '4K Upscale'],
    icon: Sparkles,
    type: 'ai-video-studio',
    tint: '#e4dcee',
    accent: '#563078',
  },
  {
    id: 'motion',
    num: '09',
    title: 'Motion Graphics',
    short: 'Motion GFX',
    tag: 'ANIMATION',
    desc: 'Fluid kinetic type, logo stingers & animated brand systems.',
    deliverables: ['Logo Reveals', 'Kinetic Type', 'Explainers'],
    icon: Film,
    type: 'motion-studio',
    tint: '#d8e4e8',
    accent: '#1f4f63',
  },
];

function PanelVisual({ item }) {
  if (item.type === 'video-studio') {
    return (
      <div className="skp-visual skp-vis-video">
        <div className="skp-nle-card">
          <div className="skp-nle-head">
            <div className="skp-nle-dots"><i /><i /><i /></div>
            <span>4K · 60FPS TIMELINE</span>
          </div>
          <div className="skp-nle-screen">
            <img src={videoSceneImg} alt="Video editing grade preview" />
          </div>
          <div className="skp-nle-tracks">
            <span className="skp-trk t1" />
            <span className="skp-trk t2" />
            <span className="skp-trk t3" />
            <i className="skp-playhead" />
          </div>
        </div>
      </div>
    );
  }

  if (item.type === 'visiting-card-studio') {
    return (
      <div className="skp-visual skp-vis-vcard">
        <div className="skp-vc skp-vc-dark">
          <span>BV</span>
          <i />
        </div>
        <div className="skp-vc skp-vc-light">
          <div className="skp-vc-top">
            <b>B</b>
            <div>
              <strong>BHAVESH VAGH</strong>
              <small>SENIOR DESIGNER</small>
            </div>
          </div>
          <div className="skp-vc-lines"><i /><i /><i /></div>
          <em className="skp-vc-foil" />
        </div>
      </div>
    );
  }

  if (item.type === 'letterhead-studio') {
    return (
      <div className="skp-visual skp-vis-lh">
        <div className="skp-lh skp-lh-back" />
        <div className="skp-lh skp-lh-front">
          <div className="skp-lh-top">
            <b>B</b>
            <div><i /><i /></div>
          </div>
          <span className="skp-lh-rule" />
          <div className="skp-lh-body"><i /><i /><i /><i /><i /><i /></div>
          <span className="skp-lh-sign" />
          <span className="skp-lh-foot" />
        </div>
      </div>
    );
  }

  if (item.type === 'ai-video-studio') {
    return (
      <div className="skp-visual skp-vis-ai">
        <span className="skp-ai-glow g1" />
        <span className="skp-ai-glow g2" />
        <div className="skp-ai-frame">
          <img src={videoSceneImg} alt="AI video frame" />
          <span className="skp-ai-tag">GEN-AI · 4K</span>
          <div className="skp-ai-prompt">
            <span>✦</span>
            <small>Generative Cinema Pipeline</small>
          </div>
        </div>
      </div>
    );
  }

  if (item.type === 'motion-studio') {
    return (
      <div className="skp-visual skp-vis-motion">
        <span className="skp-mo-ring r1" />
        <span className="skp-mo-ring r2" />
        <div className="skp-mo-play">
          <PlayCircle size={36} strokeWidth={1.5} />
        </div>
        <div className="skp-mo-bar">
          <span />
          <i className="k1" />
          <i className="k2" />
          <i className="k3" />
          <i className="k4" />
        </div>
      </div>
    );
  }

  return (
    <div className="skp-visual skp-vis-photo">
      <img src={item.image} alt={item.title} draggable={false} />
    </div>
  );
}

export default function SkillsSection({ stateClass = '', isActive = true }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!isActive || isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CAPABILITIES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [isActive, isPaused]);

  const current = CAPABILITIES[activeIdx];
  const step = (delta) =>
    setActiveIdx((prev) => (prev + delta + CAPABILITIES.length) % CAPABILITIES.length);

  return (
    <section
      className={`sp-slide sp-slide-skills ${stateClass}`}
      aria-label="Capabilities and Craft"
      aria-hidden={!isActive}
      style={{
        '--sk-tint': current.tint,
        '--sk-accent': current.accent,
      }}
    >
      {/* Simple, Calm Color-Fading Ambient Background */}
      <div className="skp-bg-fade" aria-hidden="true" />

      <div
        className="skp-deck-shell"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Minimal Centered / Split Masthead */}
        <header className="skp-masthead">
          <div className="skp-mast-left">
            <span className="skp-kicker">04 / CAPABILITIES &amp; CRAFT</span>
            <h2 className="skp-headline">
              What I <em>Craft.</em>
            </h2>
          </div>

          <div className="skp-mast-right">
            <span className="skp-counter">
              <strong>{current.num}</strong>
              <span>/ 0{CAPABILITIES.length}</span>
            </span>
            <div className="skp-nav-pair">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous capability"
              >
                <ChevronLeft size={16} strokeWidth={2.2} />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next capability"
              >
                <ChevronRight size={16} strokeWidth={2.2} />
              </button>
            </div>
          </div>
        </header>

        {/* FULL-WIDTH EXPANDING VERTICAL ACCORDION PILLARS (Unique to Slide 04) */}
        <div className="skp-accordion" role="tablist" aria-label="Services accordion">
          {CAPABILITIES.map((item, idx) => {
            const Icon = item.icon;
            const expanded = idx === activeIdx;

            return (
              <div
                key={item.id}
                role="tab"
                tabIndex={0}
                aria-selected={expanded}
                className={`skp-panel ${expanded ? 'is-expanded' : ''}`}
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
                {/* Collapsed Spine (Vertical Title + Index + Icon) */}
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
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <PanelVisual item={item} />
                      <div className="skp-scrim" aria-hidden="true" />

                      <div className="skp-open-top">
                        <span className="skp-open-tag">
                          <Icon size={12} strokeWidth={2.2} />
                          {item.tag}
                        </span>
                        <span className="skp-open-num">{item.num}</span>
                      </div>

                      <motion.div
                        className="skp-open-bottom"
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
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
    </section>
  );
}
