export default function LiveMatchCard() {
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
        T20 INTERNATIONAL · WANKHEDE STADIUM
      </div>

      {/* Teams */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: '20px',
          marginBottom: '8px',
        }}
      >
        {/* IND */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              background: '#1B5E3B',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '14px',
              fontWeight: 700,
              color: '#F0F0F0',
            }}
            className="font-plex"
          >
            IND
          </div>
          <span className="font-dm" style={{ fontSize: '12px', fontWeight: 500, color: '#F0F0F0' }}>India</span>
        </div>

        {/* VS + LIVE */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
          <span className="font-plex" style={{ fontSize: '9px', color: '#333', letterSpacing: '0.1em' }}>VS</span>
          <span
            style={{
              fontSize: '8px',
              fontWeight: 700,
              letterSpacing: '0.12em',
              color: '#FF3B3B',
              background: 'rgba(255, 59, 59, 0.1)',
              padding: '3px 10px',
              borderRadius: '4px',
            }}
            className="font-plex"
          >
            LIVE
          </span>
        </div>

        {/* AUS */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              background: '#1A3D7A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '14px',
              fontWeight: 700,
              color: '#F0F0F0',
            }}
            className="font-plex"
          >
            AUS
          </div>
          <span className="font-dm" style={{ fontSize: '12px', fontWeight: 500, color: '#F0F0F0' }}>Australia</span>
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.06)', margin: '12px 0' }} />

      {/* Stats row */}
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <div className="font-plex" style={{ fontSize: '8px', letterSpacing: '0.14em', color: '#505050', textTransform: 'uppercase', marginBottom: '4px' }}>POOL</div>
          <div className="font-dm" style={{ fontSize: '18px', fontWeight: 700, color: '#F0F0F0' }}>$840</div>
        </div>
        <div>
          <div className="font-plex" style={{ fontSize: '8px', letterSpacing: '0.14em', color: '#505050', textTransform: 'uppercase', marginBottom: '4px' }}>STAKE</div>
          <div className="font-dm" style={{ fontSize: '18px', fontWeight: 700, color: '#F0F0F0' }}>$5–$50</div>
        </div>
        <div>
          <div className="font-plex" style={{ fontSize: '8px', letterSpacing: '0.14em', color: '#505050', textTransform: 'uppercase', marginBottom: '4px' }}>CONTESTS</div>
          <div className="font-dm" style={{ fontSize: '18px', fontWeight: 700, color: '#F0F0F0' }}>42 open</div>
        </div>
      </div>
    </div>
  );
}
