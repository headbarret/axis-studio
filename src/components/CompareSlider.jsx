import React, { useState, useEffect } from 'react';

const PROJECTS = [
  {
    id: 'japandi',
    name: 'Джапанди',
    area: '87 м²',
    desc: 'Открытое пространство, природные материалы, скрытый свет',
    blueprint: '/images/japandi-blueprint.jpg',
    result: '/images/japandi-result.jpg',
    tag: 'JAPANDI RESIDENCE',
  },
  {
    id: 'loft',
    name: 'Лофт для коллекционера',
    area: '112 м²',
    desc: 'Бетон, сталь, винтажное освещение, система хранения',
    blueprint: '/images/loft-blueprint.jpg',
    result: '/images/loft-result.jpg',
    tag: "COLLECTOR'S LOFT",
  },
];

const ProjectDuo = ({ project }) => {
  const [hoveredSide, setHoveredSide] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{ ...styles.duo, flexDirection: isMobile ? 'column' : 'row', height: isMobile ? 'auto' : '520px' }}>
      {/* Blueprint side */}
      <div
        style={{
          ...styles.duoPanel,
          flex: isMobile ? 'none' : (hoveredSide === 'blueprint' ? 1.15 : hoveredSide === 'result' ? 0.85 : 1),
          height: isMobile ? '240px' : undefined,
        }}
        onMouseEnter={() => setHoveredSide('blueprint')}
        onMouseLeave={() => setHoveredSide(null)}
      >
        <img
          src={process.env.PUBLIC_URL + project.blueprint}
          alt={`${project.name} — чертёж`}
          style={{ ...styles.duoImg, filter: 'sepia(0.35) hue-rotate(185deg) saturate(0.55) brightness(0.88)' }}
          onError={(e) => { e.target.style.display = 'none'; }}
        />
        <div style={styles.duoFallbackBlueprint} />

        {/* Dark vignette */}
        <div style={{
          ...styles.duoVignette,
          opacity: hoveredSide === 'blueprint' ? 0.25 : 0.55,
        }} />

        {/* Label */}
        <div style={{ ...styles.duoLabel, bottom: '2rem', left: '2rem' }}>
          <span style={styles.duoLabelLine} />
          <span style={styles.duoLabelText}>ЧЕРТЁЖ</span>
        </div>
      </div>

      {/* Thin divider */}
      <div style={{ ...styles.divider, flexDirection: isMobile ? 'row' : 'column', width: isMobile ? '100%' : '1px', height: isMobile ? '1px' : undefined }}>
        <div style={{ ...styles.dividerLine, flex: 1, width: isMobile ? undefined : '1px', height: isMobile ? '1px' : undefined }} />
        <div style={styles.dividerDot} />
        <div style={{ ...styles.dividerLine, flex: 1, width: isMobile ? undefined : '1px', height: isMobile ? '1px' : undefined }} />
      </div>

      {/* Result side */}
      <div
        style={{
          ...styles.duoPanel,
          flex: isMobile ? 'none' : (hoveredSide === 'result' ? 1.15 : hoveredSide === 'blueprint' ? 0.85 : 1),
          height: isMobile ? '240px' : undefined,
        }}
        onMouseEnter={() => setHoveredSide('result')}
        onMouseLeave={() => setHoveredSide(null)}
      >
        <img
          src={process.env.PUBLIC_URL + project.result}
          alt={`${project.name} — реализация`}
          style={styles.duoImg}
          onError={(e) => { e.target.style.display = 'none'; }}
        />
        <div style={styles.duoFallbackResult} />

        {/* Dark vignette */}
        <div style={{
          ...styles.duoVignette,
          opacity: hoveredSide === 'result' ? 0.25 : 0.55,
        }} />

        {/* Label */}
        <div style={{ ...styles.duoLabel, bottom: '2rem', right: '2rem', left: 'unset', textAlign: 'right' }}>
          <span style={styles.duoLabelText}>РЕАЛИЗАЦИЯ</span>
          <span style={styles.duoLabelLine} />
        </div>
      </div>
    </div>
  );
};

const CompareSlider = () => {
  const [activeProject, setActiveProject] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section style={{ ...styles.section, padding: isMobile ? '4rem 0' : '8rem 0' }} id="projects">
      <div style={{ ...styles.container, padding: isMobile ? '0 1.25rem' : '0 3rem' }}>
        {/* Eyebrow */}
        <div style={styles.eyebrowRow}>
          <span style={styles.eyebrowLabel}>02 / ПРОЕКТЫ</span>
          <div style={styles.eyebrowLine} />
        </div>

        <h2 style={styles.title}>
          Чертёж<span style={styles.titleAccent}> → </span>Реальность
        </h2>
        <p style={styles.subtitle}>
          Наведите на фото, чтобы рассмотреть детали
        </p>

        {/* Tabs */}
        <div style={{ ...styles.tabs, flexWrap: isMobile ? 'wrap' : 'nowrap' }}>
          {PROJECTS.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setActiveProject(i)}
              style={{
                ...styles.tab,
                ...(activeProject === i ? styles.tabActive : {}),
              }}
            >
              <span style={styles.tabTag}>{p.tag}</span>
              <span style={styles.tabArea}>{p.area}</span>
            </button>
          ))}
        </div>

        {/* Duo layout */}
        <ProjectDuo project={PROJECTS[activeProject]} />

        {/* Project info */}
        <div style={styles.projectInfo}>
          <p style={styles.projectName}>{PROJECTS[activeProject].name}</p>
          <p style={styles.projectDesc}>{PROJECTS[activeProject].desc}</p>
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    background: '#0f0f10',
    padding: '8rem 0',
    position: 'relative',
  },
  container: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0 3rem',
  },
  eyebrowRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    marginBottom: '3rem',
  },
  eyebrowLabel: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.62rem',
    letterSpacing: '0.3em',
    color: '#A8A9AD',
    textTransform: 'uppercase',
    whiteSpace: 'nowrap',
  },
  eyebrowLine: {
    flex: 1,
    height: '1px',
    background: 'rgba(168,169,173,0.15)',
  },
  title: {
    fontFamily: "'Montserrat', sans-serif",
    fontWeight: 100,
    fontSize: 'clamp(2.2rem, 4vw, 4rem)',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: '#FFFFFF',
    marginBottom: '0.8rem',
  },
  titleAccent: {
    color: '#A8A9AD',
  },
  subtitle: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.72rem',
    letterSpacing: '0.12em',
    color: 'rgba(255,255,255,0.4)',
    marginBottom: '3rem',
  },
  tabs: {
    display: 'flex',
    gap: '1px',
    marginBottom: '2.5rem',
    borderBottom: '1px solid rgba(168,169,173,0.12)',
  },
  tab: {
    background: 'transparent',
    border: 'none',
    borderBottom: '2px solid transparent',
    padding: '0.8rem 2rem 1rem',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.3rem',
    transition: 'border-color 0.3s ease',
    marginBottom: '-1px',
  },
  tabActive: {
    borderBottomColor: '#A8A9AD',
  },
  tabTag: {
    fontFamily: "'Montserrat', sans-serif",
    fontWeight: 300,
    fontSize: '0.75rem',
    letterSpacing: '0.2em',
    color: '#FFFFFF',
    textTransform: 'uppercase',
  },
  tabArea: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.6rem',
    letterSpacing: '0.15em',
    color: '#A8A9AD',
  },
  duo: {
    display: 'flex',
    height: '520px',
    overflow: 'hidden',
    background: '#1a1a1c',
    gap: '0',
  },
  duoPanel: {
    position: 'relative',
    overflow: 'hidden',
    transition: 'flex 0.6s cubic-bezier(0.16,1,0.3,1)',
    cursor: 'default',
  },
  duoImg: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.7s cubic-bezier(0.16,1,0.3,1)',
  },
  duoFallbackBlueprint: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(135deg, #0d1520, #0a1018)',
    zIndex: -1,
  },
  duoFallbackResult: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(135deg, #1c1a18, #111213)',
    zIndex: -1,
  },
  duoVignette: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)',
    transition: 'opacity 0.5s ease',
    zIndex: 1,
  },
  divider: {
    width: '1px',
    background: 'transparent',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    zIndex: 10,
    flexShrink: 0,
    position: 'relative',
  },
  dividerLine: {
    flex: 1,
    width: '1px',
    background: 'rgba(168,169,173,0.35)',
  },
  dividerDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    background: '#A8A9AD',
    flexShrink: 0,
    boxShadow: '0 0 8px rgba(168,169,173,0.5)',
  },
  duoLabel: {
    position: 'absolute',
    display: 'flex',
    alignItems: 'center',
    gap: '0.7rem',
    zIndex: 2,
  },
  duoLabelText: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.55rem',
    letterSpacing: '0.28em',
    color: 'rgba(255,255,255,0.75)',
    textTransform: 'uppercase',
    background: 'rgba(18,18,19,0.6)',
    padding: '0.35rem 0.7rem',
    backdropFilter: 'blur(4px)',
  },
  duoLabelLine: {
    display: 'block',
    width: '2rem',
    height: '1px',
    background: 'rgba(168,169,173,0.5)',
    flexShrink: 0,
  },
  projectInfo: {
    marginTop: '2rem',
    paddingTop: '2rem',
    borderTop: '1px solid rgba(168,169,173,0.1)',
    display: 'flex',
    gap: '3rem',
    alignItems: 'baseline',
  },
  projectName: {
    fontFamily: "'Montserrat', sans-serif",
    fontWeight: 200,
    fontSize: '1.1rem',
    letterSpacing: '0.15em',
    color: '#FFFFFF',
    textTransform: 'uppercase',
  },
  projectDesc: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.72rem',
    letterSpacing: '0.08em',
    color: 'rgba(255,255,255,0.45)',
  },
};

export default CompareSlider;
