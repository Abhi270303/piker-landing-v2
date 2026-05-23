export default function TeamBuilderCard() {
  const players = [
    { name: 'V. Kohli', role: 'BAT', team: 'IND', credit: '10.5', captain: true },
    { name: 'J. Bumrah', role: 'BWL', team: 'IND', credit: '9.5', vc: true },
    { name: 'R. Sharma', role: 'BAT', team: 'IND', credit: '10.0' },
    { name: 'H. Pandya', role: 'AR', team: 'IND', credit: '9.0' },
    { name: 'S. Gill', role: 'BAT', team: 'IND', credit: '8.5' },
  ];

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#161410',
        borderRadius: '20px',
        border: '1px solid rgba(255, 255, 255, 0.06)',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}
    >
      {/* Header row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '4px',
        }}
      >
        <div style={{ display: 'flex', gap: '16px' }}>
          <span className="font-plex" style={{ fontSize: '10px', letterSpacing: '0.1em', color: '#666' }}>
            Captain
          </span>
          <span style={{ fontSize: '14px' }}>👑</span>
        </div>
        <div style={{ display: 'flex', gap: '16px' }}>
          <span className="font-plex" style={{ fontSize: '10px', letterSpacing: '0.1em', color: '#666' }}>
            Vice captain
          </span>
          <span
            className="font-plex"
            style={{
              fontSize: '9px',
              fontWeight: 700,
              color: '#1A1A1A',
              background: '#E8E4D9',
              padding: '2px 8px',
              borderRadius: '999px',
            }}
          >
            1.5×
          </span>
        </div>
      </div>

      {/* Player rows */}
      {players.map((p, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 14px',
            background: '#1C1C1C',
            borderRadius: '12px',
            border: p.captain ? '1px solid rgba(232, 49, 37, 0.2)' : '1px solid rgba(255, 255, 255, 0.04)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Avatar circle with initials */}
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: p.captain ? '#E83125' : '#2A2A2A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '11px',
                fontWeight: 700,
                color: '#F0F0F0',
              }}
              className="font-plex"
            >
              {p.name.charAt(0)}
            </div>
            <div>
              <div className="font-dm" style={{ fontSize: '13px', fontWeight: 500, color: '#E8E0D0' }}>
                {p.name}
                {p.captain && (
                  <span
                    className="font-plex"
                    style={{
                      fontSize: '8px',
                      color: '#E83125',
                      marginLeft: '8px',
                      letterSpacing: '0.08em',
                    }}
                  >
                    CAPTAIN
                  </span>
                )}
              </div>
              <div className="font-plex" style={{ fontSize: '9px', color: '#555', marginTop: '2px' }}>
                {p.credit} cr · {p.team} {p.role === 'BWL' ? '· Bowler' : ''}
              </div>
            </div>
          </div>

          {/* Points multiplier */}
          {p.captain && (
            <span className="font-plex" style={{ fontSize: '10px', fontWeight: 700, color: '#E83125' }}>
              2×
            </span>
          )}
          {p.vc && (
            <span className="font-plex" style={{ fontSize: '10px', fontWeight: 700, color: '#E8E4D9' }}>
              1.5×
            </span>
          )}
        </div>
      ))}

      {/* Bottom status */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 'auto',
          paddingTop: '8px',
        }}
      >
        <span className="font-plex" style={{ fontSize: '9px', color: '#444' }}>
          11 / 11 selected · 100 credits used
        </span>
        <span
          className="font-plex"
          style={{ fontSize: '9px', color: '#E83125', letterSpacing: '0.06em' }}
        >
          Team locked ✓
        </span>
      </div>
    </div>
  );
}
