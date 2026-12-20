import React, { useState, useRef, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowRight, ArrowLeft, Menu, X, Instagram, Linkedin, Facebook, Mail, Phone, MessageCircle, Volume2, VolumeX } from 'lucide-react';
import SimplePortfolio from './SimplePortfolio';
import SimplePreloader from './SimplePreloader';
import Preloader from './Preloader';
import AboutSection from './AboutSection';
import ProjectsSection from './ProjectsSection';
import ExperienceSection from './ExperienceSection';
import bhaveshLogo from './assets/iamges/Pirate Skull BHAVESH Logo (1).png';
import bannerVideo from './assets/iamges/BHAVESH BG video_11.mp4';
import './style.css';

function HeroBanner(){
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section className="hero-banner-section" id="top">
      <div className="hero-banner-container">
        <video
          ref={videoRef}
          className="hero-banner-video"
          src={bannerVideo}
          autoPlay
          loop
          muted={isMuted}
          playsInline
        />
        <div className="hero-banner-vignette" />
        <button
          className="banner-audio-btn"
          onClick={toggleSound}
          aria-label={isMuted ? "Unmute video" : "Mute video"}
          title={isMuted ? "Unmute audio" : "Mute audio"}
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        <div className="hero-scroll-pill">
          <span /> SCROLL TO EXPLORE
        </div>
      </div>
    </section>
  );
}

function Header({onSwitchToSimple}){const [open,setOpen]=useState(false);return <header className="header"><a className="brand-logo-link" href="#top" aria-label="Bhavesh Home"><img src={bhaveshLogo} alt="Bhavesh" className="brand-logo-img"/></a><nav className={open?'nav nav-open':'nav'}><a href="#work" onClick={()=>setOpen(false)}>Work</a><a href="#about" onClick={()=>setOpen(false)}>About</a><a href="#skills" onClick={()=>setOpen(false)}>Skills</a><a href="#contact" onClick={()=>setOpen(false)}>Contact</a></nav><div className="header-right-actions"><button type="button" className="mode-switch-simple-btn" onClick={onSwitchToSimple}><ArrowLeft size={14}/> Simple Portfolio</button><a className="header-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a></div><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button></header>}
function App(){
  const [portfolioMode, setPortfolioMode] = useState('simple');
  const [showSimpleLoader, setShowSimpleLoader] = useState(true);
  const [showAnimeLoader, setShowAnimeLoader] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [portfolioMode]);

  const handleEnterAnimated = () => {
    setShowAnimeLoader(true);
    setPortfolioMode('animated');
  };

  return (
    <>
      {showSimpleLoader && (
        <SimplePreloader onDone={() => setShowSimpleLoader(false)} />
      )}
      {showAnimeLoader && (
        <Preloader onDone={() => setShowAnimeLoader(false)} />
      )}
      {portfolioMode === 'simple' ? (
        <SimplePortfolio onSwitchToAnimated={handleEnterAnimated} />
      ) : (
        <><div className="grain"/><Header onSwitchToSimple={() => setPortfolioMode('simple')}/><main id="top"><HeroBanner/>
<AboutSection/>
<ProjectsSection/>
<ExperienceSection/>
<section className="contact section-wrap" id="contact">
  <span className="section-kicker">04 / HAVE A GOOD ONE IN MIND?</span>
  <div className="contact-content">
    <h2>Let’s make<br/><em>it mean something.</em></h2>
    <a className="contact-circle" href="mailto:bvagh222@gmail.com" aria-label="Email Bhavesh"><ArrowUpRight size={34}/></a>
  </div>
  <div className="anime-contact-links">
    <a className="anime-ct-chip" href="tel:+917016118430">
      <span className="anime-ct-icon"><Phone size={16}/></span>
      <div><small>PHONE</small><strong>+91 70161 18430</strong></div>
    </a>
    <a className="anime-ct-chip" href="mailto:bvagh222@gmail.com">
      <span className="anime-ct-icon"><Mail size={16}/></span>
      <div><small>EMAIL</small><strong>bvagh222@gmail.com</strong></div>
    </a>
    <a className="anime-ct-chip anime-ct-wa" href="https://wa.me/917016118430" target="_blank" rel="noreferrer">
      <span className="anime-ct-icon"><MessageCircle size={16}/></span>
      <div><small>WHATSAPP</small><strong>Start a Chat</strong></div>
    </a>
  </div>
  <div className="anime-social-strip">
    <a className="anime-soc-pill" href="https://www.instagram.com/vagh_296?knvt=MTExeThnYzNyanBucg==" target="_blank" rel="noreferrer">
      <Instagram size={16}/><span>Instagram</span><small>@vagh_296</small><ArrowUpRight size={14}/>
    </a>
    <a className="anime-soc-pill" href="https://www.linkedin.com/in/bhavesh-vagh-3512b03a3" target="_blank" rel="noreferrer">
      <Linkedin size={16}/><span>LinkedIn</span><small>bhavesh-vagh</small><ArrowUpRight size={14}/>
    </a>
    <a className="anime-soc-pill" href="https://www.facebook.com/bhavesh.vagh.197508?mibextid=ZbWKwL" target="_blank" rel="noreferrer">
      <Facebook size={16}/><span>Facebook</span><small>bhavesh.vagh</small><ArrowUpRight size={14}/>
    </a>
  </div>
  <div className="contact-bottom"><span>+91 70161 18430 · GOOD IDEAS START WITH A HELLO.</span><span>INDIA · WORKING WORLDWIDE</span></div>
</section></main><footer className="footer"><a className="brand-logo-link" href="#top" aria-label="Bhavesh Home"><img src={bhaveshLogo} alt="Bhavesh" className="brand-logo-img brand-logo-footer"/></a><span>© 2026 BHAVESH VAGH. MADE WITH INTENTION.</span><div className="socials"><a href="https://www.instagram.com/vagh_296?knvt=MTExeThnYzNyanBucg==" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17}/></a><a href="https://www.linkedin.com/in/bhavesh-vagh-3512b03a3" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href="https://www.facebook.com/bhavesh.vagh.197508?mibextid=ZbWKwL" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={17}/></a><a href="mailto:bvagh222@gmail.com" aria-label="Email"><Mail size={17}/></a></div><a className="back-top" href="#top">BACK TO TOP ↑</a></footer></>
      )}
    </>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
