import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PenTool, BookOpen, Clapperboard, Layout, Package, Sparkles, ArrowRight, ChevronUp, ChevronDown } from 'lucide-react';
import bgSkills from './assets/iamges/image copy.png';
import screenContent from './assets/iamges/image copy 6.png';
import './experience.css';

// 6 Core Creative Skills for Bhavesh Vagh
const skillItems = [
  {
    id: 'skill-1',
    title: 'Logo Design',
    desc: 'Crafting unique and memorable brand identities.',
    tag: 'BRANDING',
    icon: PenTool,
    color: '#ec4899',
    glow: 'rgba(236, 72, 153, 0.45)',
  },
  {
    id: 'skill-2',
    title: 'Brochure Design',
    desc: 'Professional & visually appealing marketing brochures.',
    tag: 'PRINT',
    icon: BookOpen,
    color: '#c084fc',
    glow: 'rgba(192, 132, 252, 0.45)',
  },
  {
    id: 'skill-3',
    title: 'Video Editing',
    desc: 'Editing engaging and story-driven video content.',
    tag: 'MULTIMEDIA',
    icon: Clapperboard,
    color: '#f43f5e',
    glow: 'rgba(244, 63, 94, 0.45)',
  },
  {
    id: 'skill-4',
    title: 'UI/UX Design',
    desc: 'Designing intuitive web & mobile interfaces with purpose.',
    tag: 'DIGITAL',
    icon: Layout,
    color: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.45)',
  },
  {
    id: 'skill-5',
    title: 'Packaging Design',
    desc: 'Eye-catching product labels, packaging boxes & visual identity.',
    tag: 'PACKAGING',
    icon: Package,
    color: '#fb923c',
    glow: 'rgba(251, 146, 60, 0.45)',
  },
  {
    id: 'skill-6',
    title: 'Social Media Creatives',
    desc: 'High-conversion banners, carousels & promotional kits.',
    tag: 'MARKETING',
    icon: Sparkles,
    color: '#a855f7',
    glow: 'rgba(168, 85, 247, 0.45)',
  },
];

export default function ExperienceSection() {
  // Current starting index for the 3 visible boxes
  const [startIndex, setStartIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const total = skillItems.length;

  // Interactive 3D tilt tracking for Photo Frame
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, glareX: 50, glareY: 50 });
  const [isFrameHovered, setIsFrameHovered] = useState(false);

  const handleFrameMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -y * 22, // tilt up/down up to 22 deg
      ry: x * 22,  // tilt left/right up to 22 deg
      glareX: ((x + 0.5) * 100).toFixed(1),
      glareY: ((y + 0.5) * 100).toFixed(1),
    });
  };

  const handleFrameMouseEnter = () => setIsFrameHovered(true);
  const handleFrameMouseLeave = () => {
    setIsFrameHovered(false);
    setTilt({ rx: 0, ry: 0, glareX: 50, glareY: 50 });
  };

  // Auto-cycling 3D animation (advances one box upward every 3.2 seconds)
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % total);
    }, 3200);

    return () => clearInterval(timer);
  }, [isPaused, total]);

  // Navigate manually up / down
  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  // Exactly 3 boxes are visible at any moment
  const visibleSkills = [
    skillItems[startIndex % total],
    skillItems[(startIndex + 1) % total],
    skillItems[(startIndex + 2) % total],
  ];

  return (
    <section className="skills-showcase-section" id="skills">
      {/* Background artwork: image copy.png */}
      <div
        className="skills-bg-layer"
        style={{ backgroundImage: `url("${bgSkills}")` }}
      />

      {/* Floating spirit fireflies */}
      <div className="skills-fireflies-layer" aria-hidden="true">
        <span className="skill-firefly sf1" />
        <span className="skill-firefly sf2" />
        <span className="skill-firefly sf3" />
        <span className="skill-firefly sf4" />
        <span className="skill-firefly sf5" />
      </div>

      <div className="skills-content-container">
        {/* =========================================================================
            LEFT COLUMN: TYPOGRAPHY & 3D CYCLING SKILL BOXES
            ========================================================================= */}
        <div className="skills-left-col">
          {/* Kicker Row (triggers every time customer scrolls in) */}
          <motion.div
            className="skills-kicker-row"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <span className="skills-kicker-text">MY EXPERTISE</span>
            <span className="skills-kicker-dash">—</span>
            <span className="skills-kicker-sub">CREATIVE SKILLS</span>
          </motion.div>

          {/* Heading with Ambient Magenta Glow (triggers every time) */}
          <motion.div
            className="skills-heading-wrap"
            initial={{ opacity: 0, y: 45, rotateX: 25 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h2 className="skills-heading">
              <span className="heading-line-1">MY</span>
              <span className="heading-line-2">SKILLS</span>
            </h2>
            <div className="heading-ambient-glow" />
          </motion.div>

          {/* Subtitle / Description (triggers every time) */}
          <motion.p
            className="skills-lead-desc"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.18 }}
          >
            A versatile Graphic Designer with hands-on experience in branding, digital media, and creative content production.
          </motion.p>

          {/* =========================================================================
              3D VERTICAL CYCLING BOXES CONTAINER (triggers every time)
              ========================================================================= */}
          <motion.div
            className="skills-carousel-3d-wrapper"
            initial={{ opacity: 0, y: 55, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.25 }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Interactive Up/Down Navigation Controls */}
            <div className="skills-nav-controls">
              <button
                className="skills-nav-btn prev-btn"
                onClick={handlePrev}
                aria-label="Previous skill"
                title="Previous Skill"
              >
                <ChevronUp size={16} />
              </button>
              <div className="skills-step-dots">
                {skillItems.map((_, i) => (
                  <span
                    key={i}
                    className={`step-dot ${i === startIndex ? 'active' : ''}`}
                    onClick={() => setStartIndex(i)}
                  />
                ))}
              </div>
              <button
                className="skills-nav-btn next-btn"
                onClick={handleNext}
                aria-label="Next skill"
                title="Next Skill"
              >
                <ChevronDown size={16} />
              </button>
            </div>

            {/* The 3 Visible Boxes with 3D Entrance / Exit Transitions */}
            <div className="skills-cards-stage">
              <AnimatePresence mode="popLayout" initial={false}>
                {visibleSkills.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{
                      opacity: 0,
                      y: 45,
                      scale: 0.93,
                      rotateX: -18,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      rotateX: 0,
                    }}
                    exit={{
                      opacity: 0,
                      y: -45,
                      scale: 0.92,
                      rotateX: 20,
                    }}
                    transition={{
                      duration: 0.68,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="skill-card-glass"
                    style={{
                      '--card-glow-color': item.glow,
                      '--card-accent-color': item.color,
                    }}
                  >
                    {/* Glowing Left Icon Box */}
                    <div className="skill-icon-container">
                      <div className="skill-icon-halo" />
                      <item.icon size={22} className="skill-icon-svg" />
                    </div>

                    {/* Middle Info */}
                    <div className="skill-text-info">
                      <h4 className="skill-card-title">{item.title}</h4>
                      <p className="skill-card-desc">{item.desc}</p>
                    </div>

                    {/* Right Tag Capsule */}
                    <div className="skill-tag-pill">
                      <span>{item.tag}</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* CTA Button matching 'EXPLORE MY WORK →' (triggers every time) */}
          <motion.div
            className="skills-cta-wrap"
            initial={{ opacity: 0, y: 25, scale: 0.92 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.35 }}
          >
            <a href="#work" className="skills-capsule-btn">
              <span>EXPLORE MY WORK</span>
              <ArrowRight size={15} className="capsule-arrow" />
            </a>
          </motion.div>
        </div>

        {/* =========================================================================
            RIGHT COLUMN: ENLARGED NEON TABLET FRAME WITH BHAVESH PHOTO & 3D ENTRANCE
            ========================================================================= */}
        <div className="skills-right-col">
          {/* Main 3D Entrance Container (re-triggers every time customer scrolls in) */}
          <motion.div
            className="tablet-portal-wrapper"
            initial={{
              opacity: 0,
              scale: 0.72,
              y: 110,
              rotateX: 28,
              rotateY: -14,
              filter: 'blur(8px)',
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
              y: 0,
              rotateX: 0,
              rotateY: 0,
              filter: 'blur(0px)',
            }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{
              duration: 1.15,
              ease: [0.16, 1, 0.3, 1],
            }}
            onMouseMove={handleFrameMouseMove}
            onMouseEnter={handleFrameMouseEnter}
            onMouseLeave={handleFrameMouseLeave}
          >
            {/* Ambient Pulsing Glow Halo */}
            <div className="tablet-ambient-halo" />

            {/* Tablet Outer Neon Frame (with Interactive 3D Mouse Parallax Tilt) */}
            <div
              className={`tablet-frame ${isFrameHovered ? 'frame-interactive' : 'frame-floating'}`}
              style={
                isFrameHovered
                  ? {
                      transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(35px) scale(1.03)`,
                    }
                  : undefined
              }
            >
              {/* Top Camera Notch with Neon Glow */}
              <div className="tablet-top-notch">
                <span className="notch-light" />
              </div>

              {/* 4 Corner Indicators */}
              <div className="tablet-corner tc-tl" />
              <div className="tablet-corner tc-tr" />
              <div className="tablet-corner tc-bl" />
              <div className="tablet-corner tc-br" />

              {/* Left & Right Neon Side Accents */}
              <div className="tablet-side-tab tab-left" />
              <div className="tablet-side-tab tab-right" />

              {/* Inner Screen Stage containing the High-Res Portrait + Moon */}
              <div className="tablet-screen-stage">
                <img
                  src={screenContent}
                  alt="Bhavesh Vagh Graphic Designer"
                  className="tablet-portrait-img"
                />

                {/* Dynamic Specular Glass Glare moving with Mouse */}
                <div
                  className="tablet-screen-glare"
                  style={
                    isFrameHovered
                      ? {
                          background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 255, 255, 0.28) 0%, rgba(236, 72, 153, 0.12) 35%, transparent 65%)`,
                        }
                      : undefined
                  }
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
