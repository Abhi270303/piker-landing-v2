import { useEffect, useState, useCallback } from 'react';
import SportCardStack, { CARDS } from '../components/SportCardStack';

const SCORE_PATTERNS = [
  'MI 184/3  16.2 ov',
  'RCB 142/5  14.0 ov',
  'CSK 201/4  18.3 ov',
  'KKR 98/2   10.1 ov',
  'DC  167/6  19.5 ov',
  'SRH 215/3  20.0 ov',
];

export default function Hero() {
  const [showContent, setShowContent] = useState(false);
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setShowContent(true), 600);
    return () => clearTimeout(t);
  }, []);

  const handleActiveChange = useCallback((index: number) => {
    setActiveCard(index);
  }, []);

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        width: '100%',
        height: '100dvh',
        minHeight: '700px',
        overflow: 'hidden',
        background: '#000',
      }}
    >
      {/* ── Inset frame ── */}
      <div
        style={{
          position: 'absolute',
          inset: '12px',
          borderRadius: '20px',
          overflow: 'hidden',
          background: '#080808',
        }}
        className="md:inset-[16px] md:rounded-[24px]"
      >
        {/* Logo — top left inside the frame */}
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
          style={{
            position: 'absolute',
            top: '20px',
            left: '20px',
            zIndex: 50,
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
          }}
          className="md:!top-6 md:!left-8"
        >
          <img
            src="/images/piker-logo-transparent.png"
            alt="Piker"
            style={{ height: '28px', width: 'auto' }}
            className="md:!h-8"
          />
          <span
            className="font-display"
            style={{
              fontSize: '18px',
              letterSpacing: '0.1em',
              color: '#F2EDE8',
              lineHeight: 1,
            }}
          >
            PIKER
          </span>
        </a>

        {/* CTA — top right inside the frame */}
        <a
          href="https://app.piker.io"
          target="_blank"
          rel="noopener noreferrer"
          className="font-body"
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            zIndex: 50,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            borderRadius: '999px',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            background: 'rgba(255, 255, 255, 0.06)',
            color: '#F2EDE8',
            fontSize: '12px',
            fontWeight: 400,
            textDecoration: 'none',
            transition: 'background 200ms, border-color 200ms',
            backdropFilter: 'blur(8px)',
          }}
          className="md:!top-6 md:!right-8 md:!px-[22px] md:!py-[10px] md:!text-[13px]"
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.06)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
          }}
        >
          Enter app
          <span style={{ fontSize: '16px', lineHeight: 1 }}>→</span>
        </a>

        {/* Noise overlay */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.2,
            mixBlendMode: 'overlay',
            pointerEvents: 'none',
            zIndex: 1,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '256px 256px',
          }}
        />

        {/* Cricket field circle — faint concentric rings */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: '-100px',
            top: '50%',
            transform: 'translateY(-50%)',
            width: '700px',
            height: '700px',
            borderRadius: '50%',
            border: '1px solid rgba(232,255,71,0.04)',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: '80px',
              borderRadius: '50%',
              border: '1px solid rgba(232,255,71,0.03)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: '200px',
              borderRadius: '50%',
              border: '1px solid rgba(232,255,71,0.025)',
            }}
          />
        </div>

        {/* Radial glow behind cards */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: '0',
            top: '50%',
            transform: 'translateY(-50%)',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(232,255,71,0.03) 0%, transparent 70%)',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />

        {/* Bottom gradient for text readability */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, transparent 30%, transparent 60%, rgba(0,0,0,0.5) 100%)',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        />

        {/* ── Grid Layout ── */}
        <div
          style={{
            position: 'relative',
            zIndex: 5,
            display: 'grid',
            gridTemplateColumns: 'auto 1fr',
            alignItems: 'center',
            height: '100%',
            padding: '0 80px 0 64px',
            gap: 0,
          }}
          className="hero-grid"
        >
          {/* Giant watermark in the gap area */}
          <div
            className="font-display"
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              fontSize: 'clamp(200px, 25vw, 400px)',
              color: 'rgba(242, 237, 232, 0.06)',
              letterSpacing: '-0.03em',
              lineHeight: 1,
              pointerEvents: 'none',
              userSelect: 'none',
              whiteSpace: 'nowrap',
            }}
            aria-hidden="true"
          >
            PIKER
          </div>

          {/* Left column */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              paddingTop: '80px',
              paddingBottom: '60px',
            }}
            className="hero-left-col"
          >
            {/* Headline */}
            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(48px, 12vw, 140px)',
                lineHeight: 0.88,
                letterSpacing: '-0.03em',
                color: '#F2EDE8',
                opacity: showContent ? 1 : 0,
                transform: showContent ? 'translateY(0)' : 'translateY(30px)',
                transition: 'opacity 800ms cubic-bezier(0.22,1,0.36,1) 200ms, transform 800ms cubic-bezier(0.22,1,0.36,1) 200ms',
              }}
            >
              FANTASY{' '}
              <br />
              SPORTS<span style={{ color: '#E83125' }}>.</span>
            </h1>

            {/* Subtitle */}
            <p
              className="font-body"
              style={{
                fontSize: 'clamp(14px, 1.6vw, 17px)',
                color: 'rgba(242, 237, 232, 0.4)',
                maxWidth: '420px',
                marginTop: '24px',
                lineHeight: 1.55,
                opacity: showContent ? 1 : 0,
                transform: showContent ? 'translateY(0)' : 'translateY(16px)',
                transition: 'opacity 700ms ease 400ms, transform 700ms ease 400ms',
              }}
            >
              Pick your team. Watch the match. Win for real — funds locked on Base, scoring verified by a TEE.
            </p>

            {/* Hero CTA */}
            <div
              style={{
                marginTop: '36px',
                opacity: showContent ? 1 : 0,
                transform: showContent ? 'translateY(0)' : 'translateY(16px)',
                transition: 'opacity 700ms ease 550ms, transform 700ms ease 550ms',
              }}
            >
              <a
                href="https://app.piker.io"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-cta font-plex"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0',
                  background: 'transparent',
                  border: '1px solid rgba(255,255,255,0.15)',
                  padding: 0,
                  cursor: 'pointer',
                  overflow: 'hidden',
                  position: 'relative',
                  height: '56px',
                  textDecoration: 'none',
                  borderRadius: 0,
                }}
                onMouseEnter={(e) => {
                  const text = e.currentTarget.querySelector('.hero-cta-text') as HTMLElement;
                  const arrow = e.currentTarget.querySelector('.hero-cta-arrow') as HTMLElement;
                  if (text) text.style.color = '#E83125';
                  if (arrow) { arrow.style.background = '#F04A3F'; arrow.style.transform = 'translateX(4px)'; }
                }}
                onMouseLeave={(e) => {
                  const text = e.currentTarget.querySelector('.hero-cta-text') as HTMLElement;
                  const arrow = e.currentTarget.querySelector('.hero-cta-arrow') as HTMLElement;
                  if (text) text.style.color = '#F0F0F0';
                  if (arrow) { arrow.style.background = '#E83125'; arrow.style.transform = 'translateX(0)'; }
                }}
              >
                <span
                  className="hero-cta-text"
                  style={{
                    padding: '0 24px',
                    fontSize: '13px',
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: '#F0F0F0',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    transition: 'color 200ms ease',
                  }}
                >
                  Build Your Team
                </span>
                <span
                  className="hero-cta-arrow"
                  style={{
                    width: '56px',
                    height: '56px',
                    background: '#E83125',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '18px',
                    color: '#F2EDE8',
                    flexShrink: 0,
                    transition: 'all 200ms ease',
                  }}
                >
                  →
                </span>
              </a>
            </div>
          </div>

          {/* Right column — cards */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              justifyContent: 'center',
              height: '100%',
              paddingTop: '80px',
              paddingBottom: '60px',
            }}
            className="hero-right-col"
          >
            <SportCardStack onActiveChange={handleActiveChange} />

            {/* Sport indicators */}
            <div
              style={{
                display: 'flex',
                gap: '20px',
                marginTop: '20px',
                justifyContent: 'flex-end',
                width: '300px',
              }}
              className="hero-indicators"
            >
              {CARDS.map((card) => (
                <div
                  key={card.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <div
                    style={{
                      width: activeCard === card.id ? '16px' : '4px',
                      height: '4px',
                      borderRadius: activeCard === card.id ? '2px' : '50%',
                      background: activeCard === card.id ? '#E83125' : '#2A2A2A',
                      transition: 'all 300ms ease',
                      flexShrink: 0,
                    }}
                  />
                  <span
                    className="font-plex"
                    style={{
                      fontSize: '9px',
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: activeCard === card.id ? 'rgba(232,49,37,0.6)' : '#505050',
                      transition: 'color 300ms ease',
                    }}
                  >
                    {card.label.charAt(0) + card.label.slice(1).toLowerCase()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Bottom ticker strip ── */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '36px',
            background: 'rgba(8,8,8,0.9)',
            borderTop: '1px solid rgba(242, 237, 232, 0.05)',
            overflow: 'hidden',
            zIndex: 6,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '40px',
              whiteSpace: 'nowrap',
              animation: 'ticker-scroll 25s linear infinite',
              paddingLeft: '40px',
            }}
          >
            {[...SCORE_PATTERNS, ...SCORE_PATTERNS, ...SCORE_PATTERNS, ...SCORE_PATTERNS].map((score, i) => (
              <span
                key={i}
                className="font-mono"
                style={{
                  fontSize: '11px',
                  color: i % 2 === 0 ? 'rgba(242, 237, 232, 0.2)' : 'rgba(232, 49, 37, 0.25)',
                }}
              >
                {score}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Responsive overrides */}
      <style>{`
        @media (max-width: 1023px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            grid-template-rows: auto auto !important;
            padding: 60px 20px 100px !important;
            align-content: end;
            gap: 20px;
          }
          .hero-left-col {
            align-items: center !important;
            text-align: center !important;
            padding-top: 0 !important;
            padding-bottom: 0 !important;
          }
          .hero-left-col h1 {
            margin-bottom: 8px !important;
            font-size: clamp(36px, 10vw, 56px) !important;
            white-space: nowrap !important;
          }
          .hero-left-col h1 br {
            display: none !important;
          }
          .hero-left-col p {
            max-width: 320px !important;
            margin-top: 0 !important;
            font-size: 13px !important;
          }
          .hero-cta {
            display: none !important;
          }
          .hero-right-col {
            align-items: center !important;
            padding-top: 8px !important;
            padding-bottom: 0 !important;
            transform: scale(0.78);
            transform-origin: center top;
          }
          .hero-indicators {
            justify-content: center !important;
          }
        }
      `}</style>
    </section>
  );
}
