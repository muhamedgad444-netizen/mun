import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { themes } from '../data';

function GalleryItem({ src, index, onClick }) {
  return (
    <motion.div
      className="gallery-item"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => onClick(src)}
    >
      <img src={`/${src}`} alt="" loading="lazy" />
      <div className="img-overlay" />
    </motion.div>
  );
}

function Lightbox({ src, onClose }) {
  return (
    <motion.div
      className="lightbox-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      <motion.img
        className="lightbox-img"
        src={`/${src}`}
        alt=""
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
      />
      <button className="lightbox-close" onClick={onClose}>✕</button>
    </motion.div>
  );
}

function Hero() {
  return (
    <section className="theme-section hero-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="section-subtitle">WELCOME TO THE</div>
        <h1 className="section-title">MUN CONFERENCE<br />THEMES 2024</h1>
        <p className="section-description">
          Experience the intersection of diplomacy, strategy, and exploration. 
          Scroll down to discover our curated themes for this year's conference.
        </p>
        <div className="explore-btn" onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}>
          Start the Journey
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 13l5 5 5-5M7 6l5 5 5-5"/></svg>
        </div>
      </motion.div>
    </section>
  );
}

function ThemeSection({ theme, index }) {
  const [lightboxSrc, setLightboxSrc] = useState(null);

  return (
    <section
      className="theme-section"
      id={theme.id}
      style={{ '--section-accent': theme.accent, '--section-glow': theme.accentGlow }}
    >
      {/* Big ghost number */}
      <div className="section-number" style={{ color: theme.accent }}>
        {String(index + 1).padStart(2, '0')}
      </div>

      {/* Accent glow blob */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '-50px',
          width: '350px',
          height: '350px',
          borderRadius: '50%',
          background: theme.accentGlow,
          filter: 'blur(100px)',
          transform: 'translateY(-50%)',
          pointerEvents: 'none',
          opacity: 0.5,
        }}
      />

      <motion.div
        className="section-header"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="section-subtitle" style={{ color: theme.accent }}>
          {theme.subtitle}
        </div>
        <h2 className="section-title">{theme.title}</h2>
        <p className="section-description">{theme.description}</p>
        <div className="features">
          {theme.features.map((feat, i) => (
            <span key={i} className="feature-pill">{feat}</span>
          ))}
        </div>
      </motion.div>

      {/* Flex-wrap gallery with ALL images */}
      <div className="gallery">
        {theme.images.map((img, i) => (
          <GalleryItem
            key={img}
            src={img}
            index={i}
            onClick={setLightboxSrc}
          />
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxSrc && (
          <Lightbox src={lightboxSrc} onClose={() => setLightboxSrc(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

export default function Overlay() {
  return (
    <div className="overlay">
      <Hero />
      {themes.map((theme, index) => (
        <ThemeSection key={theme.id} theme={theme} index={index} />
      ))}
      <footer className="footer">
        <p>© 2024 MUN CONFERENCE • DESIGNED FOR EXCELLENCE</p>
      </footer>
    </div>
  );
}
