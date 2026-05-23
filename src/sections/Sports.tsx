export default function Sports() {
  const sports = [
    {
      name: 'Cricket',
      subtext: 'IPL \u00b7 International Matches',
      image: '/images/image(2).png',
      status: 'LIVE NOW',
      statusColor: '#25E89E',
      statusBg: 'rgba(37, 232, 158, 0.15)',
      statusBorder: '#25E89E',
      overlay: 'none',
    },
    {
      name: 'Football',
      subtext: 'Premier League \u00b7 La Liga \u00b7 Champions League',
      image: '/images/image(1).png',
      status: 'COMING SOON',
      statusColor: 'rgba(242, 237, 232, 0.5)',
      statusBg: 'rgba(242, 237, 232, 0.05)',
      statusBorder: 'rgba(242, 237, 232, 0.2)',
      overlay: 'linear-gradient(to bottom, rgba(13, 11, 11, 0.3), rgba(13, 11, 11, 0.6))',
    },
    {
      name: 'Basketball',
      subtext: 'NBA \u00b7 EuroLeague',
      image: '/images/image.png',
      status: 'COMING SOON',
      statusColor: 'rgba(242, 237, 232, 0.5)',
      statusBg: 'rgba(242, 237, 232, 0.05)',
      statusBorder: 'rgba(242, 237, 232, 0.2)',
      overlay: 'linear-gradient(to bottom, rgba(13, 11, 11, 0.3), rgba(13, 11, 11, 0.6))',
    },
  ]

  return (
    <section
      id="sports"
      style={{
        background: '#0D0B0B',
        padding: '120px 24px',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2
          className="font-display reveal"
          style={{
            fontSize: 'clamp(48px, 6vw, 72px)',
            color: '#F2EDE8',
            marginBottom: '64px',
            textAlign: 'left',
          }}
        >
          SPORTS WE COVER
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px',
          }}
        >
          {sports.map((sport, i) => (
            <div
              key={sport.name}
              className={`reveal reveal-delay-${i + 1}`}
              style={{
                background: '#161414',
                borderRadius: '12px',
                border: '1px solid rgba(242, 237, 232, 0.08)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  aspectRatio: '3/4',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={sport.image}
                  alt={sport.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                {sport.overlay !== 'none' && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: sport.overlay,
                    }}
                  />
                )}
                <div
                  style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    background: sport.statusBg,
                    border: `1px solid ${sport.statusBorder}`,
                    color: sport.statusColor,
                    padding: '4px 12px',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  {sport.status === 'LIVE NOW' && (
                    <span
                      className="animate-pulse-dot"
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        background: '#25E89E',
                        display: 'inline-block',
                      }}
                    />
                  )}
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '11px',
                      textTransform: 'uppercase',
                    }}
                  >
                    {sport.status}
                  </span>
                </div>
              </div>

              <div style={{ padding: '24px' }}>
                <h3
                  className="font-body"
                  style={{
                    fontSize: '20px',
                    fontWeight: 500,
                    color: '#F2EDE8',
                    marginBottom: '4px',
                  }}
                >
                  {sport.name}
                </h3>
                <p
                  className="font-body"
                  style={{
                    fontSize: '13px',
                    color: 'rgba(242, 237, 232, 0.5)',
                  }}
                >
                  {sport.subtext}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
