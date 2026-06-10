import React, { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { label: 'Проекты', href: '#projects' },
  { label: 'Материалы', href: '#materials' },
  { label: 'Процесс', href: '#process' },
  { label: 'Запись', href: '#contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [ctaHover, setCtaHover] = useState(false);
  const [mobileCtaHover, setMobileCtaHover] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 900);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 900);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      style={{
        ...styles.nav,
        background: scrolled
          ? 'rgba(18,18,19,0.92)'
          : 'transparent',
        borderBottomColor: scrolled
          ? 'rgba(168,169,173,0.1)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
      }}
    >
      <div style={{ ...styles.inner, padding: isMobile ? '1rem 1.5rem' : '1.4rem 3rem' }}>
        {/* Logo */}
        <a
          href="#hero"
          style={styles.logo}
          onClick={(e) => scrollTo(e, '#hero')}
        >
          <span style={styles.logoMain}>AXIS</span>
          <span style={styles.logoSep} />
          <span style={styles.logoSub}>STUDIO</span>
        </a>

        {/* Desktop nav */}
        <div style={{ ...styles.links, display: isMobile ? 'none' : 'flex' }}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              style={styles.link}
              onClick={(e) => scrollTo(e, item.href)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            style={{
              ...styles.ctaBtn,
              background: ctaHover ? '#121213' : '#FFFFFF',
              color: ctaHover ? '#FFFFFF' : '#121213',
              borderColor: ctaHover ? 'rgba(168,169,173,0.5)' : '#FFFFFF',
            }}
            onClick={(e) => scrollTo(e, '#contact')}
            onMouseEnter={() => setCtaHover(true)}
            onMouseLeave={() => setCtaHover(false)}
          >
            Начать проект
          </a>
        </div>

        {/* Burger */}
        <button
          style={{ ...styles.burger, display: isMobile ? 'flex' : 'none' }}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Меню"
        >
          <span style={{ ...styles.burgerLine, opacity: menuOpen ? 0 : 1 }} />
          <span
            style={{
              ...styles.burgerLine,
              transform: menuOpen ? 'rotate(45deg) translateY(0)' : 'none',
              position: menuOpen ? 'absolute' : 'relative',
            }}
          />
          <span
            style={{
              ...styles.burgerLine,
              transform: menuOpen ? 'rotate(-45deg) translateY(0)' : 'none',
              position: menuOpen ? 'absolute' : 'relative',
            }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={styles.mobileMenu}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              style={styles.mobileLink}
              onClick={(e) => scrollTo(e, item.href)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            style={{
              ...styles.mobileCta,
              background: mobileCtaHover ? '#121213' : '#FFFFFF',
              color: mobileCtaHover ? '#FFFFFF' : '#121213',
              border: `1px solid ${mobileCtaHover ? 'rgba(168,169,173,0.5)' : '#FFFFFF'}`,
            }}
            onClick={(e) => scrollTo(e, '#contact')}
            onMouseEnter={() => setMobileCtaHover(true)}
            onMouseLeave={() => setMobileCtaHover(false)}
          >
            Начать проект
          </a>
        </div>
      )}
    </nav>
  );
};

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    borderBottom: '1px solid transparent',
    transition: 'background 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease',
  },
  inner: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '1.4rem 3rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    ['@media (max-width: 900px)']: {
      padding: '1rem 1.5rem',
    },
  },
  logo: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '0.5rem',
    textDecoration: 'none',
  },
  logoMain: {
    fontFamily: "'Montserrat', sans-serif",
    fontWeight: 100,
    fontSize: '1.25rem',
    letterSpacing: '0.45em',
    color: '#FFFFFF',
    textTransform: 'uppercase',
  },
  logoSep: {
    width: '1px',
    height: '14px',
    background: 'rgba(168,169,173,0.3)',
    display: 'inline-block',
    marginBottom: '1px',
  },
  logoSub: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.55rem',
    letterSpacing: '0.3em',
    color: '#A8A9AD',
    textTransform: 'uppercase',
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: '2.5rem',
  },
  link: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.6rem',
    letterSpacing: '0.2em',
    color: 'rgba(255,255,255,0.55)',
    textDecoration: 'none',
    textTransform: 'uppercase',
    transition: 'color 0.3s ease',
  },
  ctaBtn: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.6rem',
    letterSpacing: '0.2em',
    color: '#121213',
    background: '#FFFFFF',
    textDecoration: 'none',
    textTransform: 'uppercase',
    padding: '0.65rem 1.4rem',
    transition: 'background 0.3s ease, color 0.3s ease, border-color 0.3s ease',
    whiteSpace: 'nowrap',
    border: '1px solid #FFFFFF',
  },
  burger: {
    display: 'none',
    flexDirection: 'column',
    gap: '5px',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: '4px',
    position: 'relative',
  },
  burgerLine: {
    display: 'block',
    width: '22px',
    height: '1px',
    background: '#FFFFFF',
    transition: 'transform 0.3s ease, opacity 0.3s ease',
  },
  mobileMenu: {
    display: 'flex',
    flexDirection: 'column',
    padding: '1.5rem 1.5rem 2rem',
    gap: '1.5rem',
    borderTop: '1px solid rgba(168,169,173,0.1)',
  },
  mobileLink: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.7rem',
    letterSpacing: '0.2em',
    color: 'rgba(255,255,255,0.6)',
    textDecoration: 'none',
    textTransform: 'uppercase',
  },
  mobileCta: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.68rem',
    letterSpacing: '0.2em',
    color: '#121213',
    background: '#FFFFFF',
    textDecoration: 'none',
    textTransform: 'uppercase',
    padding: '0.85rem 1.8rem',
    alignSelf: 'flex-start',
    marginTop: '0.5rem',
  },
};

export default Navbar;
