import React, { useEffect, useRef, useState } from 'react';

const STAGES = [
  {
    num: '01',
    title: 'Знакомство и ТЗ',
    desc: 'Обсуждаем сценарии жизни, бюджет, стиль. Первая встреча — это разговор, а не анкета. Нам важно понять, как вы живёте.',
    detail: ['Бриф-интервью', 'Анализ бюджета', 'Определение стиля', 'Техзадание'],
  },
  {
    num: '02',
    title: 'Планировочное решение',
    desc: '3 варианта планировки с зонированием, функциональными схемами и расстановкой мебели. Вы выбираете направление.',
    detail: ['3 варианта планировки', 'Зонирование', 'Схемы движения', 'Утверждение плана'],
  },
  {
    num: '03',
    title: '3D-визуализация',
    desc: 'Детализация всех узлов, подбор материалов, финишей и мебели. Вы видите проект до начала работ.',
    detail: ['Фотореализм', 'Все узлы и детали', 'Подбор материалов', 'Спецификация мебели'],
  },
  {
    num: '04',
    title: 'Рабочая документация',
    desc: 'Чертежи для строителей, авторский надзор. Контроль каждого этапа реализации — от первого гвоздя до финального света.',
    detail: ['Рабочие чертежи', 'Ведомости материалов', 'Авторский надзор', 'Сдача объекта'],
  },
];

const Timeline = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const stageRefs = useRef([]);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const midY = window.innerHeight / 2;

      let closest = 0;
      let closestDist = Infinity;

      stageRefs.current.forEach((el, i) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const elMid = rect.top + rect.height / 2;
        const dist = Math.abs(elMid - midY);
        if (dist < closestDist) {
          closestDist = dist;
          closest = i;
        }
      });

      setActiveIndex(closest);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section ref={sectionRef} style={{ ...styles.section, padding: isMobile ? '4rem 0 6rem' : '8rem 0 12rem' }} id="process">
      <div style={{ ...styles.container, padding: isMobile ? '0 1.25rem' : '0 3rem' }}>
        {/* Eyebrow */}
        <div style={styles.eyebrowRow}>
          <span style={styles.eyebrowLabel}>04 / ПРОЦЕСС</span>
          <div style={styles.eyebrowLine} />
        </div>

        <h2 style={styles.title}>
          Сценарий<span style={styles.titleAccent}> создания</span>
        </h2>
        <p style={styles.subtitle}>Четыре акта — от идеи до реализации</p>

        {/* Stages */}
        <div style={styles.stages}>
          {STAGES.map((stage, i) => {
            const isActive = i === activeIndex;
            const isPast = i < activeIndex;

            return (
              <div
                key={stage.num}
                ref={(el) => (stageRefs.current[i] = el)}
                style={{ ...styles.stage, gap: isMobile ? '1.5rem' : '3rem' }}
              >
                {/* Left: number + line */}
                <div style={{ ...styles.stageLeft, width: isMobile ? '60px' : '100px' }}>
                  <div style={{ ...styles.stageNumWrap, width: isMobile ? '60px' : '100px', height: isMobile ? '60px' : '100px' }}>
                    <span
                      style={{
                        ...styles.stageNum,
                        fontSize: isActive
                          ? 'clamp(4rem, 8vw, 8rem)'
                          : 'clamp(2rem, 4vw, 4rem)',
                        opacity: isActive ? 1 : isPast ? 0.3 : 0.15,
                        color: isActive ? '#FFFFFF' : '#A8A9AD',
                        transition:
                          'font-size 0.6s cubic-bezier(0.16,1,0.3,1), opacity 0.5s ease, color 0.5s ease',
                      }}
                    >
                      {stage.num}
                    </span>
                  </div>

                  {/* Vertical connector line */}
                  {i < STAGES.length - 1 && (
                    <div style={styles.connector}>
                      <div
                        style={{
                          ...styles.connectorFill,
                          height: isPast ? '100%' : '0%',
                        }}
                      />
                    </div>
                  )}
                </div>

                {/* Right: content */}
                <div
                  style={{
                    ...styles.stageContent,
                    opacity: isActive ? 1 : 0.35,
                    transform: isActive ? 'translateX(0)' : 'translateX(-8px)',
                    transition:
                      'opacity 0.5s ease, transform 0.6s cubic-bezier(0.16,1,0.3,1)',
                  }}
                >
                  <h3 style={styles.stageTitle}>{stage.title}</h3>
                  <p style={styles.stageDesc}>{stage.desc}</p>

                  {/* Details list */}
                  <div
                    style={{
                      ...styles.stageDetails,
                      opacity: isActive ? 1 : 0,
                      transform: isActive ? 'translateY(0)' : 'translateY(8px)',
                      transition:
                        'opacity 0.5s ease 0.1s, transform 0.5s cubic-bezier(0.16,1,0.3,1) 0.1s',
                    }}
                  >
                    {stage.detail.map((d, di) => (
                      <div key={di} style={styles.detailItem}>
                        <div style={styles.detailDot} />
                        <span style={styles.detailText}>{d}</span>
                      </div>
                    ))}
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

const styles = {
  section: {
    background: '#121213',
    padding: '8rem 0 12rem',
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
    marginBottom: '6rem',
  },
  stages: {
    display: 'flex',
    flexDirection: 'column',
  },
  stage: {
    display: 'flex',
    gap: '3rem',
    alignItems: 'flex-start',
    minHeight: '220px',
    paddingBottom: '0',
  },
  stageLeft: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    flexShrink: 0,
    width: '100px',
  },
  stageNumWrap: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100px',
    height: '100px',
  },
  stageNum: {
    fontFamily: "'Montserrat', sans-serif",
    fontWeight: 100,
    letterSpacing: '0.05em',
    lineHeight: 1,
    display: 'block',
  },
  connector: {
    width: '1px',
    flex: 1,
    background: 'rgba(168,169,173,0.12)',
    position: 'relative',
    minHeight: '80px',
    overflow: 'hidden',
  },
  connectorFill: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    background: 'rgba(168,169,173,0.5)',
    transition: 'height 0.6s ease',
  },
  stageContent: {
    paddingTop: '1.5rem',
    paddingBottom: '4rem',
    flex: 1,
  },
  stageTitle: {
    fontFamily: "'Montserrat', sans-serif",
    fontWeight: 200,
    fontSize: 'clamp(1.1rem, 2vw, 1.5rem)',
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    color: '#FFFFFF',
    marginBottom: '1rem',
  },
  stageDesc: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.75rem',
    lineHeight: 1.8,
    letterSpacing: '0.04em',
    color: 'rgba(255,255,255,0.5)',
    maxWidth: '520px',
    marginBottom: '1.5rem',
  },
  stageDetails: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.8rem 2rem',
    transition: 'opacity 0.4s ease, transform 0.4s ease',
  },
  detailItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
  },
  detailDot: {
    width: '4px',
    height: '4px',
    borderRadius: '50%',
    background: '#A8A9AD',
    flexShrink: 0,
  },
  detailText: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.62rem',
    letterSpacing: '0.15em',
    color: '#A8A9AD',
    textTransform: 'uppercase',
  },
};

export default Timeline;
