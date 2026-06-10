import React, { useState, useEffect } from 'react';

const MATERIALS = [
  {
    id: 'marble',
    title: 'МРАМОР\n& КАМЕНЬ',
    titleSingle: 'МРАМОР & КАМЕНЬ',
    tag: '01',
    bg: '/images/marble-texture.jpg',
    fallbackGradient: 'linear-gradient(135deg, #2a2825 0%, #1d1b19 50%, #221f1c 100%)',
    accentColor: '#c8c4be',
    detail:
      'Чертежи раскладки плитки — до миллиметра. Выезд на склад подбора слэбов. Каждая плита подбирается по рисунку волокон.',
    spec: 'Мрамор / Известняк / Базальт',
  },
  {
    id: 'oak',
    title: 'МАССИВ\nДУБА',
    titleSingle: 'МАССИВ ДУБА',
    tag: '02',
    bg: '/images/oak-texture.jpg',
    fallbackGradient: 'linear-gradient(135deg, #2c2418 0%, #1e1a12 50%, #28220f 100%)',
    accentColor: '#c4a96a',
    detail:
      'Ведомость пиломатериалов. Порода, тонировка, направление волокон. Собственный цех столярки — контроль каждого стыка.',
    spec: 'Дуб / Ясень / Орех',
  },
  {
    id: 'light',
    title: 'СКРЫТЫЙ\nСВЕТ',
    titleSingle: 'СКРЫТЫЙ СВЕТ',
    tag: '03',
    bg: '/images/light-texture.jpg',
    fallbackGradient: 'linear-gradient(135deg, #1a1612 0%, #0f0d0b 50%, #1e1a14 100%)',
    accentColor: '#e8d5a0',
    detail:
      'План потолков с расчётом люкс-уровней. ШИМ-диммеры под каждый контур. Свет как архитектура пространства.',
    spec: 'Led / Neon flex / COB',
  },
  {
    id: 'air',
    title: 'АРХИТЕКТУРА\nВОЗДУХОВОДОВ',
    titleSingle: 'АРХИТЕКТУРА ВОЗДУХОВОДОВ',
    tag: '04',
    bg: '/images/duct-texture.jpg',
    fallbackGradient: 'linear-gradient(135deg, #161819 0%, #0e1012 50%, #191c1e 100%)',
    accentColor: '#8fa0b0',
    detail:
      '3D-схема вентканалов. Не прячем — обыгрываем цветом и формой. Вентиляция становится элементом дизайна.',
    spec: 'Круглый / Прямоугольный / Спираль',
  },
];

const MaterialMatrix = () => {
  const [hovered, setHovered] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const hoveredMat = MATERIALS.find((m) => m.id === hovered);

  return (
    <section style={{ ...styles.section, padding: isMobile ? '4rem 0' : '8rem 0' }} id="materials">
      {/* Global bg texture overlay */}
      <div
        style={{
          ...styles.globalBg,
          opacity: hovered ? 1 : 0,
        }}
      >
        {MATERIALS.map((m) => (
          <div
            key={m.id}
            style={{
              ...styles.globalBgLayer,
              backgroundImage: `url(${process.env.PUBLIC_URL + m.bg})`,
              opacity: hovered === m.id ? 1 : 0,
              transition: 'opacity 0.6s ease',
            }}
          />
        ))}
        {/* fallback gradient per material */}
        {hoveredMat && (
          <div
            style={{
              ...styles.globalBgLayer,
              background: hoveredMat.fallbackGradient,
              opacity: hovered ? 1 : 0,
              zIndex: -1,
            }}
          />
        )}
      </div>

      <div style={{ ...styles.container, padding: isMobile ? '0 1.25rem' : '0 3rem' }}>
        {/* Eyebrow */}
        <div style={styles.eyebrowRow}>
          <span style={styles.eyebrowLabel}>03 / МАТЕРИАЛЫ</span>
          <div style={styles.eyebrowLine} />
        </div>

        <h2 style={styles.title}>
          Матрица<span style={styles.titleAccent}> материалов</span>
        </h2>
        <p style={styles.subtitle}>Наведите на блок — узнайте, что стоит за каждым решением</p>

        {/* 2x2 grid */}
        <div style={{ ...styles.grid, gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gridTemplateRows: isMobile ? 'auto' : '1fr 1fr' }}>
          {MATERIALS.map((mat) => {
            const isHov = hovered === mat.id;
            return (
              <div
                key={mat.id}
                style={{
                  ...styles.card,
                  borderColor: isHov
                    ? `rgba(${hexToRgb(mat.accentColor)},0.5)`
                    : 'rgba(168,169,173,0.12)',
                }}
                onMouseEnter={() => setHovered(mat.id)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Card background image */}
                <div
                  style={{
                    ...styles.cardBgImg,
                    backgroundImage: `url(${process.env.PUBLIC_URL + mat.bg})`,
                  }}
                />
                <div style={{ ...styles.cardBgFallback, background: mat.fallbackGradient }} />

                {/* Dark overlay — lifts on hover */}
                <div
                  style={{
                    ...styles.cardOverlay,
                    opacity: isHov ? 0.5 : 0.85,
                  }}
                />

                {/* Content */}
                <div style={styles.cardInner}>
                  {/* Tag */}
                  <span style={styles.cardTag}>{mat.tag}</span>

                  {/* Title */}
                  <h3
                    style={{
                      ...styles.cardTitle,
                      color: isHov ? mat.accentColor : '#FFFFFF',
                    }}
                  >
                    {mat.titleSingle}
                  </h3>

                  {/* Detail — slides in on hover (always visible on mobile) */}
                  <div
                    style={{
                      ...styles.cardDetail,
                      opacity: (isHov || isMobile) ? 1 : 0,
                      transform: (isHov || isMobile) ? 'translateY(0)' : 'translateY(12px)',
                    }}
                  >
                    <p style={styles.cardDetailText}>{mat.detail}</p>
                    <div style={styles.cardSpec}>
                      <span style={styles.cardSpecLabel}>МАТЕРИАЛЫ</span>
                      <span style={{ ...styles.cardSpecValue, color: mat.accentColor }}>
                        {mat.spec}
                      </span>
                    </div>
                  </div>

                  {/* Corner arrow */}
                  <div
                    style={{
                      ...styles.cardArrow,
                      opacity: isHov ? 1 : 0.3,
                      transform: isHov ? 'translate(0,0)' : 'translate(-4px,4px)',
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M4 16L16 4M16 4H8M16 4V12"
                        stroke={isHov ? mat.accentColor : '#A8A9AD'}
                        strokeWidth="1"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}

const styles = {
  section: {
    position: 'relative',
    padding: '8rem 0',
    background: '#0d0d0e',
    overflow: 'hidden',
  },
  globalBg: {
    position: 'absolute',
    inset: 0,
    transition: 'opacity 0.6s ease',
    pointerEvents: 'none',
    zIndex: 0,
  },
  globalBgLayer: {
    position: 'absolute',
    inset: 0,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    filter: 'brightness(0.28)',
    transform: 'scale(1.0)',
  },
  container: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0 3rem',
    position: 'relative',
    zIndex: 1,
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
    marginBottom: '4rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gridTemplateRows: '1fr 1fr',
    gap: '1px',
    background: 'rgba(168,169,173,0.1)',
    border: '1px solid rgba(168,169,173,0.1)',
  },
  card: {
    position: 'relative',
    minHeight: '300px',
    cursor: 'pointer',
    overflow: 'hidden',
    border: '1px solid rgba(168,169,173,0.12)',
    transition: 'border-color 0.4s ease',
  },
  cardBgImg: {
    position: 'absolute',
    inset: 0,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    transition: 'transform 0.7s cubic-bezier(0.16,1,0.3,1)',
    zIndex: 0,
  },
  cardBgFallback: {
    position: 'absolute',
    inset: 0,
    zIndex: 0,
  },
  cardOverlay: {
    position: 'absolute',
    inset: 0,
    background: '#0d0d0e',
    transition: 'opacity 0.5s ease',
    zIndex: 1,
  },
  cardInner: {
    position: 'relative',
    zIndex: 2,
    padding: '2.5rem',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '300px',
  },
  cardTag: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.6rem',
    letterSpacing: '0.3em',
    color: 'rgba(168,169,173,0.5)',
    display: 'block',
    marginBottom: '1rem',
  },
  cardTitle: {
    fontFamily: "'Montserrat', sans-serif",
    fontWeight: 200,
    fontSize: 'clamp(1.1rem, 2vw, 1.7rem)',
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    lineHeight: 1.2,
    transition: 'color 0.4s ease',
    marginBottom: 'auto',
  },
  cardDetail: {
    transition: 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.16,1,0.3,1)',
    marginTop: '1.5rem',
  },
  cardDetailText: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.72rem',
    lineHeight: 1.75,
    letterSpacing: '0.04em',
    color: 'rgba(255,255,255,0.6)',
    marginBottom: '1.2rem',
  },
  cardSpec: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.3rem',
  },
  cardSpecLabel: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.55rem',
    letterSpacing: '0.25em',
    color: 'rgba(168,169,173,0.5)',
    textTransform: 'uppercase',
  },
  cardSpecValue: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.68rem',
    letterSpacing: '0.1em',
  },
  cardArrow: {
    position: 'absolute',
    bottom: '2rem',
    right: '2rem',
    transition: 'opacity 0.4s ease, transform 0.4s ease',
  },
};

export default MaterialMatrix;
