import { useEffect, useState } from 'react'

export default function MatchCard() {
  const [timeLeft, setTimeLeft] = useState('')
  const [isLive, setIsLive] = useState(false)

  useEffect(() => {
    // Target: May 30, 2025, 7:30 PM IST
    const targetDate = new Date('2025-05-30T19:30:00+05:30')

    function updateCountdown() {
      const now = new Date()
      const diff = targetDate.getTime() - now.getTime()

      if (diff <= 0) {
        setIsLive(true)
        setTimeLeft('MATCH LIVE')
        return
      }

      const hours = Math.floor(diff / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((diff % (1000 * 60)) / 1000)

      setTimeLeft(
        `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
      )
    }

    updateCountdown()
    const interval = setInterval(updateCountdown, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section
      style={{
        background: 'linear-gradient(180deg, #0D0B0B 0%, #161414 100%)',
        padding: '120px 24px',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: '64px',
        }}
        className="flex-col md:flex-row"
      >
        {/* Left column - Text */}
        <div className="reveal-left w-full md:w-[55%]">
          <p
            className="font-mono"
            style={{
              fontSize: '12px',
              color: '#E83125',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              marginBottom: '16px',
            }}
          >
            MATCH CARD
          </p>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(36px, 4vw, 56px)',
              color: '#F2EDE8',
              lineHeight: 0.95,
              letterSpacing: '-0.02em',
              marginBottom: '20px',
            }}
          >
            The Fairest Match Card in Cricket
          </h2>
          <p
            className="font-body"
            style={{
              fontSize: '16px',
              color: 'rgba(242, 237, 232, 0.5)',
              lineHeight: 1.6,
              maxWidth: '400px',
              marginBottom: '32px',
            }}
          >
            Pick your XI before the first ball. Watch every boundary and wicket update in real time. When the match ends, the contract pays — automatically.
          </p>
          <a
            href="https://app.piker.io"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body"
            style={{
              display: 'inline-block',
              fontSize: '14px',
              fontWeight: 500,
              color: '#F2EDE8',
              background: '#E83125',
              padding: '12px 24px',
              borderRadius: '8px',
              textDecoration: 'none',
              transition: 'background 200ms, transform 200ms',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget
              el.style.background = '#F04A3F'
              el.style.transform = 'scale(1.03)'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget
              el.style.background = '#E83125'
              el.style.transform = 'scale(1)'
            }}
          >
            Build Your Team
          </a>
        </div>

        {/* Right column - Match Card Mockup */}
        <div className="reveal-right flex w-full justify-center md:w-[45%]">
          <div
            style={{
              maxWidth: '340px',
              width: '100%',
              background: '#1A1818',
              borderRadius: '16px',
              border: '1px solid rgba(242, 237, 232, 0.08)',
              padding: '24px',
              boxShadow: '0 24px 64px rgba(0, 0, 0, 0.4)',
            }}
          >
            {/* Match Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '20px',
              }}
            >
              <span
                className="font-display"
                style={{
                  fontSize: '28px',
                  color: '#004BA0',
                  lineHeight: 1,
                }}
              >
                MI
              </span>
              <span
                className="font-mono"
                style={{
                  fontSize: '11px',
                  color: 'rgba(242, 237, 232, 0.3)',
                }}
              >
                VS
              </span>
              <span
                className="font-display"
                style={{
                  fontSize: '28px',
                  color: '#EC1C24',
                  lineHeight: 1,
                }}
              >
                RCB
              </span>
            </div>

            {/* Divider */}
            <div
              style={{
                height: '1px',
                background: 'rgba(242, 237, 232, 0.08)',
                margin: '16px 0',
              }}
            />

            {/* Countdown */}
            <div style={{ textAlign: 'center' }}>
              <p
                className="font-body"
                style={{
                  fontSize: '11px',
                  color: 'rgba(242, 237, 232, 0.4)',
                  textTransform: 'uppercase',
                  marginBottom: '8px',
                }}
              >
                Starts in
              </p>
              {isLive ? (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                  }}
                >
                  <span
                    className="animate-pulse-dot"
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: '#25E89E',
                      display: 'inline-block',
                    }}
                  />
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '32px',
                      color: '#25E89E',
                      letterSpacing: '0.05em',
                    }}
                  >
                    MATCH LIVE
                  </span>
                </div>
              ) : (
                <span
                  className="font-mono"
                  style={{
                    fontSize: '32px',
                    color: '#F2EDE8',
                    letterSpacing: '0.05em',
                  }}
                >
                  {timeLeft}
                </span>
              )}
            </div>

            {/* Divider */}
            <div
              style={{
                height: '1px',
                background: 'rgba(242, 237, 232, 0.08)',
                margin: '16px 0',
              }}
            />

            {/* CTA */}
            <a
              href="https://app.piker.io"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body"
              style={{
                display: 'block',
                width: '100%',
                textAlign: 'center',
                fontSize: '14px',
                fontWeight: 500,
                color: '#F2EDE8',
                background: '#E83125',
                padding: '14px',
                borderRadius: '8px',
                textDecoration: 'none',
                marginTop: '16px',
                transition: 'background 200ms',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = '#F04A3F' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = '#E83125' }}
            >
              Build Your Team
            </a>

            {/* Fee label */}
            <p
              className="font-mono"
              style={{
                fontSize: '10px',
                color: 'rgba(242, 237, 232, 0.3)',
                textAlign: 'center',
                marginTop: '8px',
              }}
            >
              5% platform fee &middot; No hidden charges
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
