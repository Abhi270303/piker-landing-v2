export default function EscrowCard() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#111111',
        borderRadius: '16px',
        border: '1px solid rgba(255, 255, 255, 0.06)',
        padding: '28px 32px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      {/* Top label */}
      <div className="font-plex" style={{ fontSize: '10px', letterSpacing: '0.16em', color: '#505050', textTransform: 'uppercase', marginBottom: '16px' }}>
        ON-CHAIN ESCROW · BASE
      </div>

      {/* Amount row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '8px' }}>
        {/* Gold circle */}
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: '#C8A84E',
            flexShrink: 0,
          }}
        />
        <div>
          <div
            className="font-display"
            style={{
              fontSize: '32px',
              color: '#F0F0F0',
              letterSpacing: '-0.01em',
              lineHeight: 1.1,
            }}
          >
            10.00 USDC
          </div>
          <div className="font-plex" style={{ fontSize: '10px', color: '#505050', marginTop: '4px' }}>
            staked · match locked · commit hash verified
          </div>
        </div>
      </div>

      {/* Status pills */}
      <div style={{ display: 'flex', gap: '8px', marginTop: '20px' }}>
        {['Hash committed', 'Team locked', 'TEE watching'].map((label) => (
          <span
            key={label}
            className="font-plex"
            style={{
              fontSize: '9px',
              letterSpacing: '0.06em',
              color: '#808080',
              background: '#1A1A1A',
              padding: '6px 14px',
              borderRadius: '999px',
              border: '1px solid rgba(255, 255, 255, 0.06)',
            }}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
