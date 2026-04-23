import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { themes } from '../data';

export default function ProgressBar() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const height = window.innerHeight;
      const index = Math.min(
        Math.round(scrollY / height),
        themes.length - 1
      );
      setActive(index);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="progress-container">
      <div className="progress-dots">
        {themes.map((theme, i) => (
          <motion.div
            key={theme.id}
            className={`progress-dot ${i === active ? 'active' : ''}`}
            style={i === active ? { background: theme.accent } : {}}
            layout
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          />
        ))}
      </div>
      <div className="slide-counter">
        {String(active + 1).padStart(2, '0')} / {String(themes.length).padStart(2, '0')}
      </div>
    </div>
  );
}
