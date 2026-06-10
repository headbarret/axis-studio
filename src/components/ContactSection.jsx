import React, { useState, useEffect } from 'react';

const ContactSection = () => {
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [time, setTime] = useState('');
  const [date, setDate] = useState('');
  const [isOpen, setIsOpen] = useState(true);
  const [submitHover, setSubmitHover] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const moscowOffset = 3 * 60;
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const moscow = new Date(utc + moscowOffset * 60000);

      const h = String(moscow.getHours()).padStart(2, '0');
      const m = String(moscow.getMinutes()).padStart(2, '0');
      const s = String(moscow.getSeconds()).padStart(2, '0');
      setTime(`${h}:${m}:${s}`);

      const days = ['ВС', 'ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ'];
      const day = days[moscow.getDay()];
      const dd = String(moscow.getDate()).padStart(2, '0');
      const mm = String(moscow.getMonth() + 1).padStart(2, '0');
      const yyyy = moscow.getFullYear();
      setDate(`${day} ${dd}.${mm}.${yyyy}`);

      const hour = moscow.getHours();
      setIsOpen(hour >= 9 && hour < 20);
    };

    tick();
    const interval = setInterval(tick, 1000);

    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleSubmit = () => {
    if (!phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section style={{ ...styles.section, padding: isMobile ? '4rem 0' : '8rem 0' }} id="contact">
      <div style={styles.gridOverlay} />

      <div style={{ ...styles.container, padding: isMobile ? '0 1.25rem' : '0 3rem' }}>
        {/* Eyebrow */}
        <div style={{ ...styles.eyebrowRow, marginBottom: isMobile ? '3rem' : '5rem' }}>
          <span style={styles.eyebrowLabel}>05 / ЗАПИСЬ</span>
          <div style={styles.eyebrowLine} />
        </div>

        <div style={{
          ...styles.split,
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
          gap: isMobile ? '3rem' : '6rem',
        }}>
          {/* LEFT: Clock */}
          <div style={styles.clockSide}>
            <div style={{ ...styles.clockWrap, paddingRight: isMobile ? '0' : '4rem', borderRight: isMobile ? 'none' : '1px solid rgba(168,169,173,0.1)', borderBottom: isMobile ? '1px solid rgba(168,169,173,0.1)' : 'none', paddingBottom: isMobile ? '3rem' : '0' }}>
              {/* Status pill */}
              <div style={styles.statusRow}>
                <div
                  style={{
                    ...styles.statusDot,
                    background: isOpen ? '#4ade80' : '#ef4444',
                    boxShadow: isOpen
                      ? '0 0 8px rgba(74,222,128,0.5)'
                      : '0 0 8px rgba(239,68,68,0.5)',
                  }}
                />
                <span style={styles.statusText}>
                  {isOpen ? 'ПРИЁМ ЗАЯВОК ОТКРЫТ' : 'ОТВЕТИМ ЗАВТРА С 9:00'}
                </span>
              </div>

              {/* Big clock */}
              <div style={styles.clockDisplay}>
                <span style={styles.clockTime}>{time}</span>
                <span style={styles.clockLabel}>МОСКВА / MSK UTC+3</span>
              </div>

              <div style={styles.clockDate}>{date}</div>

              {/* Decorative horizontal line */}
              <div style={styles.clockDivider} />

              <p style={styles.clockTagline}>
                Каждый проект начинается с разговора.
                <br />
                Расскажите нам о своём пространстве.
              </p>
            </div>
          </div>

          {/* RIGHT: Form */}
          <div style={styles.formSide}>
            <h2 style={styles.formTitle}>
              Начать
              <br />
              <span style={styles.formTitleAccent}>проектирование</span>
            </h2>

            {submitted ? (
              <div style={styles.successBlock}>
                <div style={styles.successIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 12L10 17L19 7"
                      stroke="#A8A9AD"
                      strokeWidth="1"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <p style={styles.successTitle}>ЗАЯВКА ОТПРАВЛЕНА</p>
                <p style={styles.successText}>
                  Мы свяжемся с вами в течение рабочего дня.
                  <br />
                  Ждём разговора!
                </p>
              </div>
            ) : (
              <div style={styles.formBlock}>
                <p style={styles.formLabel}>ТЕЛЕФОН ИЛИ TELEGRAM</p>
                <div style={styles.inputWrap}>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+7 (999) 000-00-00 или @username"
                    style={styles.input}
                    onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                  />
                  <div style={styles.inputUnderline} />
                </div>

                <button
                  style={{
                    ...styles.submitBtn,
                    background: submitHover ? '#121213' : '#FFFFFF',
                    color: submitHover ? '#FFFFFF' : '#121213',
                    borderColor: submitHover ? 'rgba(168,169,173,0.5)' : '#FFFFFF',
                  }}
                  onClick={handleSubmit}
                  onMouseEnter={() => setSubmitHover(true)}
                  onMouseLeave={() => setSubmitHover(false)}
                >
                  <span>Начать проектирование</span>
                  <svg
                    width="20"
                    height="10"
                    viewBox="0 0 20 10"
                    fill="none"
                    style={styles.btnArrow}
                  >
                    <path
                      d="M0 5H18M14 1L18 5L14 9"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                  </svg>
                </button>

                <p style={styles.formNote}>
                  Без спама. Только по делу.
                  <br />
                  Обратная связь в течение 1 рабочего дня.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    background: '#0a0a0b',
    padding: '8rem 0',
    position: 'relative',
    overflow: 'hidden',
  },
  gridOverlay: {
    position: 'absolute',
    inset: 0,
    backgroundImage:
      'linear-gradient(rgba(168,169,173,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(168,169,173,0.04) 1px, transparent 1px)',
    backgroundSize: '80px 80px',
    pointerEvents: 'none',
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
    marginBottom: '5rem',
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
  split: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '6rem',
    alignItems: 'start',
  },
  /* -- CLOCK -- */
  clockSide: {
    position: 'relative',
  },
  clockWrap: {
    paddingRight: '4rem',
    borderRight: '1px solid rgba(168,169,173,0.1)',
  },
  statusRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.8rem',
    marginBottom: '3rem',
  },
  statusDot: {
    width: '7px',
    height: '7px',
    borderRadius: '50%',
    flexShrink: 0,
    animation: 'pulse 2s infinite',
  },
  statusText: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.62rem',
    letterSpacing: '0.28em',
    color: '#A8A9AD',
    textTransform: 'uppercase',
  },
  clockDisplay: {
    marginBottom: '1rem',
  },
  clockTime: {
    fontFamily: "'Montserrat', sans-serif",
    fontWeight: 100,
    fontSize: 'clamp(3rem, 6vw, 6.5rem)',
    letterSpacing: '0.05em',
    color: '#FFFFFF',
    display: 'block',
    lineHeight: 1,
    fontVariantNumeric: 'tabular-nums',
  },
  clockLabel: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.6rem',
    letterSpacing: '0.25em',
    color: 'rgba(168,169,173,0.5)',
    textTransform: 'uppercase',
    display: 'block',
    marginTop: '0.6rem',
  },
  clockDate: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.68rem',
    letterSpacing: '0.2em',
    color: 'rgba(255,255,255,0.3)',
    textTransform: 'uppercase',
    marginBottom: '2.5rem',
  },
  clockDivider: {
    width: '60px',
    height: '1px',
    background: 'rgba(168,169,173,0.25)',
    marginBottom: '2rem',
  },
  clockTagline: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.72rem',
    lineHeight: 2,
    letterSpacing: '0.06em',
    color: 'rgba(255,255,255,0.4)',
  },
  /* -- FORM -- */
  formSide: {
    paddingTop: '1rem',
  },
  formTitle: {
    fontFamily: "'Montserrat', sans-serif",
    fontWeight: 100,
    fontSize: 'clamp(2rem, 4vw, 3.5rem)',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: '#FFFFFF',
    lineHeight: 1.15,
    marginBottom: '3rem',
  },
  formTitleAccent: {
    color: '#A8A9AD',
  },
  formBlock: {
    display: 'flex',
    flexDirection: 'column',
  },
  formLabel: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.58rem',
    letterSpacing: '0.3em',
    color: 'rgba(168,169,173,0.6)',
    textTransform: 'uppercase',
    marginBottom: '0.8rem',
  },
  inputWrap: {
    position: 'relative',
    marginBottom: '2.5rem',
  },
  input: {
    width: '100%',
    background: 'transparent',
    border: 'none',
    borderBottom: '1px solid rgba(168,169,173,0.3)',
    padding: '0.8rem 0',
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.85rem',
    letterSpacing: '0.08em',
    color: '#FFFFFF',
    outline: 'none',
    transition: 'border-color 0.3s ease',
    caretColor: '#A8A9AD',
  },
  inputUnderline: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '0%',
    height: '1px',
    background: '#A8A9AD',
    transition: 'width 0.4s ease',
  },
  submitBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '1.5rem',
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.68rem',
    letterSpacing: '0.22em',
    textTransform: 'uppercase',
    color: '#121213',
    background: '#FFFFFF',
    border: '1px solid #FFFFFF',
    padding: '1rem 2.2rem',
    cursor: 'pointer',
    transition: 'background 0.3s ease, color 0.3s ease',
    alignSelf: 'flex-start',
    marginBottom: '1.5rem',
  },
  btnArrow: {
    transition: 'transform 0.3s ease',
  },
  formNote: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.6rem',
    lineHeight: 1.9,
    letterSpacing: '0.06em',
    color: 'rgba(255,255,255,0.25)',
  },
  /* -- SUCCESS -- */
  successBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
    paddingTop: '1rem',
  },
  successIcon: {
    width: '48px',
    height: '48px',
    border: '1px solid rgba(168,169,173,0.4)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  successTitle: {
    fontFamily: "'Montserrat', sans-serif",
    fontWeight: 200,
    fontSize: '1.1rem',
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    color: '#FFFFFF',
  },
  successText: {
    fontFamily: "'Roboto Mono', monospace",
    fontSize: '0.72rem',
    lineHeight: 1.9,
    letterSpacing: '0.06em',
    color: 'rgba(255,255,255,0.45)',
  },
};

export default ContactSection;
