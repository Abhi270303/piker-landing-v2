export default function TeamSelectCard() {
  const players = [
    'V. Kohli', 'R. Sharma', 'J. Bumrah',
    'H. Pandya', 'S. Gill', 'K. Rahul',
    'R. Jadeja', 'M. Siraj', 'A. Patel',
    'S. Iyer', 'Y. Jaiswal',
  ];

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#111111',
        borderRadius: '16px',
        border: '1px solid rgba(255, 255, 255, 0.06)',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* Top label */}
      <div className="font-plex" style={{ fontSize: '10px', letterSpacing: '0.16em', color: '#505050', textTransform: 'uppercase' }}>
        YOUR TEAM · 11 PLAYERS
      </div>

      {/* Player chips */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '16px' }}>
        {players.map((p, i) => (
          <span
            key={i}
            className="font-dm"
            style={{
              fontSize: '12px',
              fontWeight: 500,
              color: '#F0F0F0',
              background: '#1A1A1A',
              padding: '8px 16px',
              borderRadius: '999px',
              border: '1px solid rgba(255, 255, 255, 0.06)',
              whiteSpace: 'nowrap',
            }}
          >
            {p}
          </span>
        ))}
      </div>

      {/* Bottom row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 'auto',
          paddingTop: '20px',
          borderTop: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        <span className="font-plex" style={{ fontSize: '10px', color: '#505050' }}>
          100 / 100 credits used
        </span>
        <span
          className="font-plex"
          style={{
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '0.08em',
            color: '#E83125',
            cursor: 'pointer',
            transition: 'color 200ms',
          }}
          onMouseEnter={(e) => { (e.target as HTMLElement).style.color = '#F04A3F'; }}
          onMouseLeave={(e) => { (e.target as HTMLElement).style.color = '#E83125'; }}
        >
          Ready to stake →
        </span>
      </div>
    </div>
  );
}
