export default function Trust() {
  return (
    <section
      id="trust"
      style={{
        background: '#161414',
        padding: '120px 24px',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Asymmetric headline — left-aligned with right-aligned accent line */}
        <div
          className="reveal"
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            marginBottom: '16px',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(48px, 7vw, 88px)',
              color: '#F2EDE8',
              letterSpacing: '-0.02em',
              lineHeight: 0.9,
            }}
          >
            BUILT TO BE
            <br />
            TRUSTED
          </h2>
          <div
            style={{
              width: '120px',
              height: '2px',
              background: '#E83125',
              marginBottom: '12px',
              flexShrink: 0,
            }}
          />
        </div>

        <p
          className="font-body reveal"
          style={{
            fontSize: '16px',
            color: 'rgba(242, 237, 232, 0.45)',
            maxWidth: '420px',
            marginBottom: '72px',
          }}
        >
          You don't need to trust us. The math does the talking.
        </p>

        {/* 3-column grid with more visual weight */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '20px',
          }}
        >
          {/* Card 1 — Smart Contract */}
          <div
            className="reveal reveal-delay-1"
            style={{
              background: '#0D0B0B',
              borderRadius: '12px',
              border: '1px solid rgba(242, 237, 232, 0.06)',
              overflow: 'hidden',
            }}
          >
            {/* Visual top — abstract vault/contract pattern */}
            <div
              style={{
                height: '140px',
                background: 'linear-gradient(135deg, #1a1212 0%, #0D0B0B 100%)',
                position: 'relative',
                overflow: 'hidden',
                borderBottom: '1px solid rgba(242, 237, 232, 0.06)',
              }}
            >
              {/* Hexagonal grid pattern */}
              <svg
                viewBox="0 0 400 140"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.15 }}
              >
                <defs>
                  <pattern id="hex" x="0" y="0" width="30" height="26" patternUnits="userSpaceOnUse">
                    <polygon points="15,0 30,7.5 30,22.5 15,30 0,22.5 0,7.5" fill="none" stroke="#E83125" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="400" height="140" fill="url(#hex)" />
              </svg>
              {/* Central shield element */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="48" height="56" viewBox="0 0 48 56" fill="none">
                  <path d="M24 2L4 12v16c0 12 8.5 22 20 26 11.5-4 20-14 20-26V12L24 2z" stroke="#E83125" strokeWidth="2" fill="rgba(232,49,37,0.08)" />
                  <path d="M24 2L4 12v16c0 12 8.5 22 20 26 11.5-4 20-14 20-26V12L24 2z" stroke="#E83125" strokeWidth="0.5" fill="none" opacity="0.3" />
                  <rect x="18" y="24" width="12" height="10" rx="2" stroke="#E83125" strokeWidth="1.5" fill="none" />
                  <circle cx="24" cy="19" r="4" stroke="#E83125" strokeWidth="1.5" fill="none" />
                </svg>
              </div>
            </div>
            <div style={{ padding: '28px 28px 32px' }}>
              <span className="font-mono" style={{ fontSize: '11px', color: '#E83125', letterSpacing: '0.08em' }}>01</span>
              <h3
                className="font-body"
                style={{
                  fontSize: '18px',
                  fontWeight: 500,
                  color: '#F2EDE8',
                  marginTop: '8px',
                  marginBottom: '12px',
                }}
              >
                Smart Contract Vault
              </h3>
              <p
                className="font-body"
                style={{
                  fontSize: '14px',
                  color: 'rgba(242, 237, 232, 0.5)',
                  lineHeight: 1.6,
                }}
              >
                Your money sits in a program on Base. No human can touch it until the match ends. The code is the custodian.
              </p>
            </div>
          </div>

          {/* Card 2 — Verified Scoring */}
          <div
            className="reveal reveal-delay-2"
            style={{
              background: '#0D0B0B',
              borderRadius: '12px',
              border: '1px solid rgba(242, 237, 232, 0.06)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '140px',
                background: 'linear-gradient(135deg, #0f1814 0%, #0D0B0B 100%)',
                position: 'relative',
                overflow: 'hidden',
                borderBottom: '1px solid rgba(242, 237, 232, 0.06)',
              }}
            >
              {/* Circuit trace pattern */}
              <svg
                viewBox="0 0 400 140"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.2 }}
              >
                <line x1="40" y1="20" x2="40" y2="60" stroke="#25E89E" strokeWidth="0.5" />
                <line x1="40" y1="60" x2="120" y2="60" stroke="#25E89E" strokeWidth="0.5" />
                <line x1="120" y1="60" x2="120" y2="110" stroke="#25E89E" strokeWidth="0.5" />
                <line x1="120" y1="60" x2="200" y2="30" stroke="#25E89E" strokeWidth="0.5" />
                <line x1="200" y1="30" x2="200" y2="110" stroke="#25E89E" strokeWidth="0.5" />
                <line x1="200" y1="70" x2="300" y2="70" stroke="#25E89E" strokeWidth="0.5" />
                <line x1="300" y1="70" x2="300" y2="120" stroke="#25E89E" strokeWidth="0.5" />
                <line x1="300" y1="70" x2="370" y2="40" stroke="#25E89E" strokeWidth="0.5" />
                <circle cx="40" cy="20" r="3" fill="#25E89E" />
                <circle cx="120" cy="110" r="3" fill="#25E89E" />
                <circle cx="200" cy="110" r="3" fill="#25E89E" />
                <circle cx="300" cy="120" r="3" fill="#25E89E" />
                <circle cx="370" cy="40" r="3" fill="#25E89E" />
              </svg>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <rect x="8" y="8" width="32" height="32" rx="4" stroke="#25E89E" strokeWidth="2" fill="rgba(37,232,158,0.06)" />
                  <rect x="16" y="16" width="16" height="16" rx="2" stroke="#25E89E" strokeWidth="1" fill="none" opacity="0.5" />
                  <circle cx="24" cy="24" r="4" fill="#25E89E" opacity="0.8" />
                </svg>
              </div>
            </div>
            <div style={{ padding: '28px 28px 32px' }}>
              <span className="font-mono" style={{ fontSize: '11px', color: '#25E89E', letterSpacing: '0.08em' }}>02</span>
              <h3
                className="font-body"
                style={{
                  fontSize: '18px',
                  fontWeight: 500,
                  color: '#F2EDE8',
                  marginTop: '8px',
                  marginBottom: '12px',
                }}
              >
                Scoring You Can Verify
              </h3>
              <p
                className="font-body"
                style={{
                  fontSize: '14px',
                  color: 'rgba(242, 237, 232, 0.5)',
                  lineHeight: 1.6,
                }}
              >
                A Trusted Execution Environment computes every point inside a secure chip. Mathematically provable, impossible to manipulate.
              </p>
            </div>
          </div>

          {/* Card 3 — Triple Verification */}
          <div
            className="reveal reveal-delay-3"
            style={{
              background: '#0D0B0B',
              borderRadius: '12px',
              border: '1px solid rgba(242, 237, 232, 0.06)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '140px',
                background: 'linear-gradient(135deg, #141418 0%, #0D0B0B 100%)',
                position: 'relative',
                overflow: 'hidden',
                borderBottom: '1px solid rgba(242, 237, 232, 0.06)',
              }}
            >
              {/* Three converging data streams */}
              <svg
                viewBox="0 0 400 140"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.25 }}
              >
                {/* Stream 1 — ESPN */}
                <text x="30" y="30" fill="#F2EDE8" fontSize="8" fontFamily="JetBrains Mono">ESPN</text>
                <line x1="60" y1="35" x2="180" y2="70" stroke="#E83125" strokeWidth="1" strokeDasharray="4,4">
                  <animate attributeName="stroke-dashoffset" from="0" to="-16" dur="1s" repeatCount="indefinite" />
                </line>
                {/* Stream 2 — Cricbuzz */}
                <text x="30" y="110" fill="#F2EDE8" fontSize="8" fontFamily="JetBrains Mono">CRICBUZZ</text>
                <line x1="80" y1="105" x2="180" y2="75" stroke="#25E89E" strokeWidth="1" strokeDasharray="4,4">
                  <animate attributeName="stroke-dashoffset" from="0" to="-16" dur="1.2s" repeatCount="indefinite" />
                </line>
                {/* Stream 3 — BCCI */}
                <text x="300" y="30" fill="#F2EDE8" fontSize="8" fontFamily="JetBrains Mono">BCCI</text>
                <line x1="300" y1="35" x2="220" y2="70" stroke="#E83125" strokeWidth="1" strokeDasharray="4,4">
                  <animate attributeName="stroke-dashoffset" from="0" to="-16" dur="0.8s" repeatCount="indefinite" />
                </line>
                {/* Convergence point */}
                <circle cx="200" cy="72" r="10" stroke="#F2EDE8" strokeWidth="1.5" fill="rgba(242,237,232,0.05)" />
                <circle cx="200" cy="72" r="3" fill="#F2EDE8" />
                {/* Output */}
                <line x1="210" y1="72" x2="350" y2="72" stroke="#F2EDE8" strokeWidth="1" opacity="0.4" />
                <polygon points="345,68 355,72 345,76" fill="#F2EDE8" opacity="0.4" />
              </svg>
            </div>
            <div style={{ padding: '28px 28px 32px' }}>
              <span className="font-mono" style={{ fontSize: '11px', color: '#F2EDE8', letterSpacing: '0.08em', opacity: 0.5 }}>03</span>
              <h3
                className="font-body"
                style={{
                  fontSize: '18px',
                  fontWeight: 500,
                  color: '#F2EDE8',
                  marginTop: '8px',
                  marginBottom: '12px',
                }}
              >
                Three Sources. One Truth.
              </h3>
              <p
                className="font-body"
                style={{
                  fontSize: '14px',
                  color: 'rgba(242, 237, 232, 0.5)',
                  lineHeight: 1.6,
                }}
              >
                Stats from ESPNcricinfo, Cricbuzz, and BCCI feed into the TEE simultaneously. All three must agree before any point counts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
