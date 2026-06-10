import React, { useEffect, useRef, useState } from 'react';

const Hero = () => {
  const containerRef = useRef(null);
  const interiorRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollReveal, setScrollReveal] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };

    const handleScroll = () => {
      const hero = containerRef.current;
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / (rect.height * 0.6)));
      setScrollReveal(progress);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });

    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const [ctaHover, setCtaHover] = useState(false);

  const rotateX = mousePos.y * -4;
  const rotateY = mousePos.x * 4;
  const revealOpacity = Math.min(scrollReveal * 2, 1);
  const revealScale = 0.88 + scrollReveal * 0.12;

  return (
    <section ref={containerRef} style={styles.hero} id="hero">
      {/* Grid overlay */}
      <div style={styles.gridLines} />

      {/* Perspective container for 3D effect */}
      <div style={{ ...styles.perspectiveWrap }}>
        {/* Interior image — reveals on scroll/mouse */}
        <div
          ref={interiorRef}
          style={{
            ...styles.interiorLayer,
            opacity: revealOpacity,
            transform: `
              perspective(1200px)
              rotateX(${rotateX}deg)
              rotateY(${rotateY}deg)
              scale(${revealScale})
              translateZ(${scrollReveal * 40}px)
            `,
          }}
        >
          <img
            src={process.env.PUBLIC_URL + '/images/hero-bg.jpg'}
            alt="Интерьер AXIS Studio"
            style={styles.interiorImg}
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          {/* fallback gradient when no image */}
          <div style={styles.interiorFallback} />

          {/* Line-mesh overlay that dissolves as image appears */}
          <div
            style={{
              ...styles.lineMesh,
              opacity: 1 - revealOpacity,
            }}
          />
        </div>

        {/* Dark vignette */}
        <div style={styles.vignette} />

        {/* Content */}
        <div style={{
          ...styles.content,
          padding: isMobile ? '0 1.5rem' : '0 8vw',
          paddingBottom: isMobile ? '5rem' : '6rem',
        }}>
          <p style={styles.eyebrow}>AXIS STUDIO / МОСКВА</p>

          <h1 style={styles.headline}>
            <span style={styles.headlineLine}>ДИЗАЙН — ЭТО</span>
            <span style={styles.headlineLine}>НЕ ПОДБОР МЕБЕЛИ.</span>
            <span style={{ ...styles.headlineLine, ...styles.headlineAccent }}>
              ЭТО ПРОЕКТИРОВАНИЕ СЦЕНАРИЕВ
            </span>
          </h1>

          <p style={styles.subheadline}>
            Интерьеры, в которых живут
          </p>

          <div style={styles.actions}>
            <button
              onClick={scrollToContact}
              onMouseEnter={() => setCtaHover(true)}
              onMouseLeave={() => setCtaHover(false)}
              style={{
                ...styles.cta,
                background: ctaHover ? '#FFFFFF' : 'transparent',
                color: ctaHover ? '#121213' : '#FFFFFF',
                borderColor: ctaHover ? '#FFFFFF' : 'rgba(168,169,173,0.4)',
              }}
            >
              <span>Начать проектирование</span>
              <svg width="20" height="10" viewBox="0 0 20 10" fill="none" style={styles.ctaArrow}>
                <path d="M0 5H18M14 1L18 5L14 9" stroke="currentColor" strokeWidth="1"/>
              </svg>
            </button>
          </div>

          {/* Scroll hint */}
          <div style={{ ...styles.scrollHint, left: isMobile ? '1.5rem' : '8vw' }}>
            <div style={styles.scrollLine} />
            <span style={styles.scrollLabel}>SCROLL</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const styles = {
  hero: {
    position: 'relative',
    width: '100%',
    height: '100vh',
    minHeight: '700px',
    overflow: 'hidden',
    background: '#0a0a0b',
  },
  gridLines: {
    position: 'absolute',
    inset: 0,
    backgroundImage: `
      linear-gradient(rgba(168,169,173,0.07) 1px, transparent 1px),
      linear-gradient(90deg, rgba(168,169,173,0.07) 1px, transparent 1px)
    `,
    backgroundSize: '80px 80px',
    zIndex: 1,
    pointerEvents: 'none',
  },
  perspectiveWrap: {
    position: 'absolute',
    inset: 0,
    perspective: '1200px',
  },
  interiorLayer: {
    position: 'absolute',
    inset: '-5%',
    transformStyle: 'preserve-3d',
    transition: 'transform 0.1s ease-out',
    zIndex: 2,
  },
  interiorImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  interiorFallback: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(135deg, #1a1a1c 0%, #0f0f11 40%, #1c1a18 100%)',
    zIndex: -1,
  },
  lineMesh: {
    position: 'absolute',
    inset: 0,
    backgroundImage: `
      linear-gradient(rgba(168,169,173,0.15) 1px, transparent 1px),
      linear-gradient(90deg, rgba(168,169,173,0.15) 1px, transparent 1px)
    `,
    backgroundSize: '40px 40px',
    transition: 'opacity 0.3s ease',
  },
  vignette: {
    position: 'absolute',
    inset: 0,
    background: `
      radial-gradient(ellipse at center, transparent 30%, rgba(10,10,11,0.7) 100%),
      linear-gradient(to bottom, rgba(10,10,11,0.3) 0%, transparent 30%, transparent 60%, rgba(10,10,11,0.8) 100%)
    `,
    zIndex: 3,
    pointerEvents: 'none',
  },
  content: {
    position: 'absolute',
    inset: 0,
    zIndex: 4,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
    padding: '0 8vw',
    paddingBottom: '6rem',
  },
  eyebrow: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.62rem',
    letterSpacing: '0.3em',
    color: '#A8A9AD',
    textTransform: 'uppercase',
    marginBottom: '2.5rem',
    opacity: 0.8,
  },
  headline: {
    fontFamily: "'Montserrat', sans-serif",
    fontWeight: 100,
    fontSize: 'clamp(1.8rem, 4.5vw, 5rem)',
    letterSpacing: '0.12em',
    lineHeight: 1.1,
    textTransform: 'uppercase',
    color: '#FFFFFF',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.15em',
    marginBottom: '2rem',
  },
  headlineLine: {
    display: 'block',
  },
  headlineAccent: {
    color: '#A8A9AD',
    fontSize: '0.72em',
    letterSpacing: '0.18em',
    marginTop: '0.3em',
  },
  subheadline: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.78rem',
    letterSpacing: '0.2em',
    color: 'rgba(255,255,255,0.5)',
    textTransform: 'uppercase',
    marginBottom: '3rem',
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: '2rem',
  },
  cta: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '1.2rem',
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.68rem',
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    color: '#FFFFFF',
    background: 'transparent',
    border: '1px solid rgba(168,169,173,0.4)',
    padding: '1rem 2.2rem',
    cursor: 'pointer',
    transition: 'background 0.3s ease, color 0.3s ease',
  },
  ctaArrow: {
    transition: 'transform 0.3s ease',
  },
  scrollHint: {
    position: 'absolute',
    bottom: '2.5rem',
    left: '8vw',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  scrollLine: {
    width: '40px',
    height: '1px',
    background: 'rgba(168,169,173,0.4)',
  },
  scrollLabel: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.58rem',
    letterSpacing: '0.3em',
    color: 'rgba(168,169,173,0.5)',
    textTransform: 'uppercase',
  },
};

export default Hero;
