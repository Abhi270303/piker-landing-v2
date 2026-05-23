export default function MatchCard() {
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
        justifyContent: 'space-between',
      }}
    >
      {/* Top label row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <span className="font-plex" style={{ fontSize: '10px', letterSpacing: '0.1em', color: '#666' }}>
          Featured · T20 International
        </span>
        <span
          className="font-plex"
          style={{
            fontSize: '9px',
            letterSpacing: '0.08em',
            color: '#FF3B3B',
            background: 'rgba(255, 59, 59, 0.1)',
            padding: '3px 10px',
            borderRadius: '4px',
          }}
        >
          ● Live · 49:44
        </span>
      </div>

      {/* Teams center */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '32px',
          marginTop: '16px',
          flex: 1,
        }}
      >
        {/* India */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
          {/* BCCI logo circle */}
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              background: '#1B3A5C',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '10px',
              fontWeight: 700,
              color: '#C4A35A',
              border: '2px solid rgba(196, 163, 90, 0.3)',
            }}
            className="font-plex"
          >
            BCCI
          </div>
          <span className="font-dm" style={{ fontSize: '12px', fontWeight: 500, color: '#E8E0D0' }}>India</span>
          <span className="font-plex" style={{ fontSize: '20px', fontWeight: 700, color: '#E8E0D0' }}>186 / 4</span>
          <span className="font-plex" style={{ fontSize: '9px', color: '#555' }}>16.2 ov</span>
        </div>

        {/* Center */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
          <span className="font-plex" style={{ fontSize: '10px', color: '#444' }}>VS</span>
          <span
            className="font-dm"
            style={{ fontSize: '18px', fontWeight: 700, color: '#E8E0D0' }}
          >
            India by 44
          </span>
          <span className="font-plex" style={{ fontSize: '9px', color: '#555' }}>Required RR · 11.2</span>
        </div>

        {/* Australia */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              background: '#1A4A1A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '10px',
              fontWeight: 700,
              color: '#FFD700',
              border: '2px solid rgba(255, 215, 0, 0.3)',
            }}
            className="font-plex"
          >
            CA
          </div>
          <span className="font-dm" style={{ fontSize: '12px', fontWeight: 500, color: '#E8E0D0' }}>Australia</span>
          <span className="font-plex" style={{ fontSize: '20px', fontWeight: 700, color: '#E8E0D0' }}>142 / 8</span>
          <span className="font-plex" style={{ fontSize: '9px', color: '#555' }}>15.4 ov</span>
        </div>
      </div>

      {/* Bottom row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: '20px',
          paddingTop: '16px',
          borderTop: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        <div style={{ display: 'flex', gap: '28px' }}>
          <div>
            <div className="font-plex" style={{ fontSize: '8px', letterSpacing: '0.12em', color: '#555', textTransform: 'uppercase' }}>Pool</div>
            <div className="font-dm" style={{ fontSize: '16px', fontWeight: 700, color: '#E8E0D0', marginTop: '2px' }}>$2,840</div>
          </div>
          <div>
            <div className="font-plex" style={{ fontSize: '8px', letterSpacing: '0.12em', color: '#555', textTransform: 'uppercase' }}>Entries</div>
            <div className="font-dm" style={{ fontSize: '16px', fontWeight: 700, color: '#E8E0D0', marginTop: '2px' }}>3,420</div>
          </div>
          <div>
            <div className="font-plex" style={{ fontSize: '8px', letterSpacing: '0.12em', color: '#555', textTransform: 'uppercase' }}>Stake</div>
            <div className="font-dm" style={{ fontSize: '16px', fontWeight: 700, color: '#E8E0D0', marginTop: '2px' }}>$5–$50</div>
          </div>
        </div>

        {/* Watch button */}
        <button
          className="font-dm"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 18px',
            borderRadius: '999px',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            background: 'rgba(255, 255, 255, 0.06)',
            color: '#E8E0D0',
            fontSize: '12px',
            fontWeight: 500,
            cursor: 'pointer',
            transition: 'background 200ms',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.06)'; }}
        >
          Watch ↗
        </button>
      </div>
    </div>
  );
}
