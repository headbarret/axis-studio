import React, { useState, useEffect } from 'react';

const Footer = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const handleMapClick = () => {
    window.open(
      'https://www.google.com/maps/search/?api=1&query=Москва',
      '_blank',
      'noopener noreferrer'
    );
  };

  return (
    <footer style={styles.footer}>
      {/* Top divider */}
      <div style={styles.topLine} />

      <div style={{ ...styles.container, padding: isMobile ? '3rem 1.25rem 2rem' : '5rem 3rem 3rem' }}>
        {/* Main footer grid */}
        <div style={{
          ...styles.grid,
          gridTemplateColumns: isMobile ? '1fr 1fr' : '1.6fr 1fr 0.8fr 1.2fr',
          gap: isMobile ? '2rem' : '4rem',
        }}>
          {/* Brand */}
          <div style={styles.brand}>
            <div style={styles.logo}>
              <span style={styles.logoMain}>AXIS</span>
              <span style={styles.logoSub}>STUDIO</span>
            </div>
            <p style={styles.brandDesc}>
              Студия дизайна интерьеров.
              <br />
              Проектируем сценарии жизни.
            </p>
            <div style={styles.socialRow}>
              <a
                href="https://t.me/"
                target="_blank"
                rel="noopener noreferrer"
                style={styles.socialLink}
                aria-label="Telegram"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M21.8 2.9L18.4 19.2C18.1 20.5 17.3 20.8 16.2 20.2L11.2 16.5L8.8 18.8C8.5 19.1 8.3 19.3 7.7 19.3L8.1 14.2L17.7 5.5C18.1 5.1 17.6 4.9 17 5.4L5.1 12.8L0.2 11.3C-0.9 10.9 -0.9 10.2 0.4 9.6L20.3 2C21.3 1.6 22.2 2.2 21.8 2.9Z"
                    fill="currentColor"
                  />
                </svg>
                <span>Telegram</span>
              </a>
              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={styles.socialLink}
                aria-label="Instagram"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5"/>
                  <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
                </svg>
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Contacts */}
          <div style={styles.contacts}>
            <p style={styles.colLabel}>КОНТАКТЫ</p>
            <a href="tel:+74951234567" style={styles.contactLink}>
              +7 (495) 123-45-67
            </a>
            <a href="https://t.me/axis_studio" style={styles.contactLink} target="_blank" rel="noopener noreferrer">
              @axis_studio
            </a>
            <a href="mailto:hello@axisstudio.ru" style={styles.contactLink}>
              hello@axisstudio.ru
            </a>
            <div style={{ marginTop: '2rem' }}>
              <p style={styles.colLabel}>РЕЖИМ РАБОТЫ</p>
              <p style={styles.infoText}>Пн – Пт: 09:00 – 20:00</p>
              <p style={styles.infoText}>Сб: 10:00 – 16:00</p>
              <p style={{ ...styles.infoText, opacity: 0.3 }}>Вс: выходной</p>
            </div>
          </div>

          {/* Navigation */}
          <div style={styles.nav}>
            <p style={styles.colLabel}>НАВИГАЦИЯ</p>
            {[
              { label: 'Hero', href: '#hero' },
              { label: 'Проекты', href: '#projects' },
              { label: 'Материалы', href: '#materials' },
              { label: 'Процесс', href: '#process' },
              { label: 'Запись', href: '#contact' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                style={styles.navLink}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Map */}
          <div style={styles.mapCol}>
            <p style={styles.colLabel}>АДРЕС</p>
            <p style={styles.infoText}>Москва, Россия</p>
            <div
              style={styles.mapPlaceholder}
              onClick={handleMapClick}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && handleMapClick()}
              title="Открыть в Google Maps"
            >
              {/* SVG mock map */}
              <svg
                viewBox="0 0 280 160"
                xmlns="http://www.w3.org/2000/svg"
                style={styles.mapSvg}
              >
                {/* Grid */}
                <line x1="70" y1="0" x2="70" y2="160" stroke="rgba(168,169,173,0.08)" strokeWidth="1"/>
                <line x1="140" y1="0" x2="140" y2="160" stroke="rgba(168,169,173,0.08)" strokeWidth="1"/>
                <line x1="210" y1="0" x2="210" y2="160" stroke="rgba(168,169,173,0.08)" strokeWidth="1"/>
                <line x1="0" y1="40" x2="280" y2="40" stroke="rgba(168,169,173,0.08)" strokeWidth="1"/>
                <line x1="0" y1="80" x2="280" y2="80" stroke="rgba(168,169,173,0.08)" strokeWidth="1"/>
                <line x1="0" y1="120" x2="280" y2="120" stroke="rgba(168,169,173,0.08)" strokeWidth="1"/>

                {/* Streets */}
                <path d="M0 60 Q70 55 140 65 Q210 75 280 60" stroke="rgba(168,169,173,0.18)" strokeWidth="2" fill="none"/>
                <path d="M0 100 Q80 95 140 100 Q200 105 280 95" stroke="rgba(168,169,173,0.18)" strokeWidth="2" fill="none"/>
                <path d="M90 0 Q95 40 100 80 Q105 120 95 160" stroke="rgba(168,169,173,0.18)" strokeWidth="2" fill="none"/>
                <path d="M185 0 Q180 40 175 80 Q170 120 180 160" stroke="rgba(168,169,173,0.18)" strokeWidth="2" fill="none"/>

                {/* Blocks */}
                <rect x="110" y="20" width="30" height="35" fill="rgba(168,169,173,0.06)" rx="1"/>
                <rect x="150" y="15" width="25" height="40" fill="rgba(168,169,173,0.06)" rx="1"/>
                <rect x="110" y="110" width="55" height="30" fill="rgba(168,169,173,0.06)" rx="1"/>

                {/* Pin */}
                <circle cx="140" cy="75" r="6" fill="#FFFFFF" opacity="0.9"/>
                <circle cx="140" cy="75" r="3" fill="#0a0a0b"/>
                {/* Pulse ring */}
                <circle cx="140" cy="75" r="12" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
              </svg>

              <div style={styles.mapOverlay}>
                <span style={styles.mapCta}>
                  Открыть карту
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ marginLeft: '0.5rem' }}>
                    <path d="M2 10L10 2M10 2H5M10 2V7" stroke="currentColor" strokeWidth="1"/>
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          ...styles.bottomBar,
          flexDirection: isMobile ? 'column' : 'row',
          gap: isMobile ? '0.5rem' : '0',
          alignItems: isMobile ? 'flex-start' : 'center',
        }}>
          <p style={styles.copyright}>
            © {new Date().getFullYear()} AXIS Studio. Все права защищены.
          </p>
          <p style={styles.bottomRight}>
            Москва — Интерьеры, в которых живут
          </p>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    background: '#080809',
    position: 'relative',
  },
  topLine: {
    width: '100%',
    height: '1px',
    background: 'rgba(168,169,173,0.12)',
  },
  container: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '5rem 3rem 3rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1.6fr 1fr 0.8fr 1.2fr',
    gap: '4rem',
    marginBottom: '4rem',
  },
  /* Brand */
  brand: {},
  logo: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '0.5rem',
    marginBottom: '1.5rem',
  },
  logoMain: {
    fontFamily: "'Montserrat', sans-serif",
    fontWeight: 100,
    fontSize: '1.8rem',
    letterSpacing: '0.4em',
    textTransform: 'uppercase',
    color: '#FFFFFF',
  },
  logoSub: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.6rem',
    letterSpacing: '0.35em',
    color: '#A8A9AD',
    textTransform: 'uppercase',
  },
  brandDesc: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.68rem',
    lineHeight: 2,
    letterSpacing: '0.06em',
    color: 'rgba(255,255,255,0.3)',
    marginBottom: '2rem',
  },
  socialRow: {
    display: 'flex',
    gap: '1.5rem',
  },
  socialLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.62rem',
    letterSpacing: '0.15em',
    color: 'rgba(168,169,173,0.6)',
    textDecoration: 'none',
    textTransform: 'uppercase',
    transition: 'color 0.3s ease',
  },
  /* Contacts */
  contacts: {},
  colLabel: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.55rem',
    letterSpacing: '0.3em',
    color: 'rgba(168,169,173,0.4)',
    textTransform: 'uppercase',
    marginBottom: '1.2rem',
  },
  contactLink: {
    display: 'block',
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.72rem',
    letterSpacing: '0.08em',
    color: 'rgba(255,255,255,0.6)',
    textDecoration: 'none',
    marginBottom: '0.7rem',
    transition: 'color 0.3s ease',
  },
  infoText: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.68rem',
    letterSpacing: '0.06em',
    color: 'rgba(255,255,255,0.35)',
    lineHeight: 1.8,
  },
  /* Nav */
  nav: {},
  navLink: {
    display: 'block',
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.68rem',
    letterSpacing: '0.12em',
    color: 'rgba(255,255,255,0.35)',
    textDecoration: 'none',
    textTransform: 'uppercase',
    marginBottom: '0.8rem',
    transition: 'color 0.3s ease',
  },
  /* Map */
  mapCol: {},
  mapPlaceholder: {
    marginTop: '1.2rem',
    position: 'relative',
    width: '100%',
    height: '160px',
    background: '#0f0f10',
    border: '1px solid rgba(168,169,173,0.1)',
    cursor: 'pointer',
    overflow: 'hidden',
    transition: 'border-color 0.3s ease',
  },
  mapSvg: {
    width: '100%',
    height: '100%',
  },
  mapOverlay: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    padding: '0.8rem',
    background: 'linear-gradient(to top, rgba(8,8,9,0.8) 0%, transparent 60%)',
  },
  mapCta: {
    display: 'flex',
    alignItems: 'center',
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.58rem',
    letterSpacing: '0.2em',
    color: 'rgba(168,169,173,0.7)',
    textTransform: 'uppercase',
  },
  /* Bottom */
  bottomBar: {
    paddingTop: '2rem',
    borderTop: '1px solid rgba(168,169,173,0.08)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  copyright: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.58rem',
    letterSpacing: '0.12em',
    color: 'rgba(168,169,173,0.25)',
  },
  bottomRight: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.58rem',
    letterSpacing: '0.12em',
    color: 'rgba(168,169,173,0.2)',
    textTransform: 'uppercase',
  },
};

export default Footer;
