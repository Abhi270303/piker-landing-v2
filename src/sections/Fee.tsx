export default function Fee() {
  return (
    <section
      id="fees"
      style={{
        background: '#0D0B0B',
        padding: '80px 24px',
      }}
    >
      <div style={{ maxWidth: '800px', margin: '0 auto' }} className="reveal">
        <h2
          className="font-display"
          style={{
            fontSize: 'clamp(40px, 5vw, 56px)',
            color: '#F2EDE8',
            textAlign: 'center',
            marginBottom: '48px',
          }}
        >
          THE MATH IS SIMPLE
        </h2>

        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '48px',
          }}
          className="flex-col md:flex-row"
        >
          <div style={{ textAlign: 'center' }}>
            <p
              className="font-body"
              style={{
                fontSize: '12px',
                color: 'rgba(242, 237, 232, 0.4)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: '8px',
              }}
            >
              The Industry
            </p>
            <p
              className="font-display"
              style={{
                fontSize: '64px',
                color: 'rgba(242, 237, 232, 0.2)',
                letterSpacing: '-0.02em',
                lineHeight: 1,
              }}
            >
              10–25%
            </p>
          </div>

          <div
            style={{
              width: '1px',
              height: '80px',
              background: 'rgba(242, 237, 232, 0.1)',
            }}
            className="hidden md:block"
          />
          <div
            style={{
              width: '80px',
              height: '1px',
              background: 'rgba(242, 237, 232, 0.1)',
            }}
            className="md:hidden"
          />

          <div style={{ textAlign: 'center' }}>
            <p
              className="font-body"
              style={{
                fontSize: '12px',
                color: '#E83125',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: '8px',
              }}
            >
              Piker
            </p>
            <p
              className="font-display"
              style={{
                fontSize: '96px',
                color: '#E83125',
                letterSpacing: '-0.02em',
                lineHeight: 1,
              }}
            >
              5%
            </p>
          </div>
        </div>

        <p
          className="font-body"
          style={{
            fontSize: '14px',
            color: 'rgba(242, 237, 232, 0.5)',
            textAlign: 'center',
            marginTop: '40px',
            maxWidth: '500px',
            margin: '40px auto 0',
          }}
        >
          That's it. 5% flat fee. No hidden charges, no platform rake. Stated once, because once is enough.
        </p>
      </div>
    </section>
  )
}
