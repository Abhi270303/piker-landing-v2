export default function PayoutCard() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#E8E4D9',
        borderRadius: '20px',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        color: '#1A1A1A',
      }}
    >
      {/* Top label */}
      <span className="font-plex" style={{ fontSize: '10px', letterSpacing: '0.1em', color: '#888' }}>
        Latest payout
      </span>

      {/* Amount */}
      <div style={{ marginTop: 'auto', marginBottom: '12px' }}>
        <div
          className="font-display"
          style={{
            fontSize: '48px',
            color: '#1A1A1A',
            letterSpacing: '-0.02em',
            lineHeight: 1,
          }}
        >
          +$24.50
        </div>
      </div>

      {/* Confirmation text */}
      <span className="font-plex" style={{ fontSize: '10px', color: '#888', marginBottom: '16px' }}>
        Confirmed in 0.4s · Your wallet
      </span>

      {/* Pills row */}
      <div style={{ display: 'flex', gap: '8px' }}>
        <span
          className="font-plex"
          style={{
            fontSize: '9px',
            letterSpacing: '0.06em',
            color: '#555',
            background: 'rgba(0,0,0,0.06)',
            padding: '5px 12px',
            borderRadius: '999px',
          }}
        >
          USDC
        </span>
        <span
          className="font-plex"
          style={{
            fontSize: '9px',
            letterSpacing: '0.06em',
            color: '#555',
            background: 'rgba(0,0,0,0.06)',
            padding: '5px 12px',
            borderRadius: '999px',
          }}
        >
          Base
        </span>
      </div>
    </div>
  );
}
