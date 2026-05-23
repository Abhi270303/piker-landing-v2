import { useState } from 'react';

function WaitlistForm() {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email")?.toString().trim();
    if (!email) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("http://localhost:4000/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "landing-v2" }),
      });
      const body = await res.json().catch(() => null) as { error?: string } | null;
      if (!res.ok) throw new Error(body?.error ?? `Request failed (${res.status})`);
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <p
        className="font-dm"
        style={{
          fontSize: '18px',
          color: '#F2EDE8',
          textAlign: 'center',
          maxWidth: '400px',
          margin: '0 auto',
        }}
      >
        You're on the list. We'll be in touch.
      </p>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="reveal flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
      style={{
        maxWidth: '480px',
        margin: '0 auto',
        width: '100%',
      }}
    >
      <input
        type="email"
        name="email"
        required
        placeholder="you@cricket.fan"
        className="font-body"
        style={{
          flex: 1,
          minWidth: '240px',
          borderRadius: '999px',
          border: '1px solid rgba(242, 237, 232, 0.15)',
          background: 'rgba(242, 237, 232, 0.04)',
          padding: '14px 24px',
          fontSize: '15px',
          color: '#F2EDE8',
          outline: 'none',
          transition: 'border-color 200ms',
        }}
        onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(242, 237, 232, 0.35)'; }}
        onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(242, 237, 232, 0.15)'; }}
      />
      <button
        type="submit"
        disabled={submitting}
        className="font-body"
        style={{
          borderRadius: '999px',
          background: '#E83125',
          color: '#F2EDE8',
          padding: '14px 28px',
          fontSize: '15px',
          fontWeight: 600,
          border: 'none',
          cursor: 'pointer',
          transition: 'background 200ms, transform 200ms',
          whiteSpace: 'nowrap',
          opacity: submitting ? 0.6 : 1,
        }}
        onMouseEnter={(e) => {
          if (!submitting) {
            e.currentTarget.style.background = '#F04A3F';
            e.currentTarget.style.transform = 'scale(1.03)';
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = '#E83125';
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        {submitting ? 'Sending…' : 'Join waitlist'}
      </button>
      {error && (
        <p
          className="font-mono"
          style={{
            fontSize: '12px',
            color: '#E83125',
            textAlign: 'center',
            width: '100%',
            marginTop: '8px',
          }}
        >
          {error}
        </p>
      )}
    </form>
  );
}

export default function Footer() {
  return (
    <footer
      style={{
        background: '#0D0B0B',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* ─── PICK / PLAY / PROVE ─────────────────────────────────── */}
      <div
        style={{
          padding: '120px 24px 80px',
          position: 'relative',
        }}
      >
        {/* Large background watermark */}
        <div
          className="font-display"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            fontSize: 'clamp(200px, 35vw, 500px)',
            color: 'rgba(242, 237, 232, 0.06)',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            lineHeight: 1,
            letterSpacing: '-0.02em',
          }}
        >
          PIKER
        </div>

        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div
            className="reveal"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
            }}
          >
            <p
              className="font-display"
              style={{
                fontSize: 'clamp(64px, 12vw, 160px)',
                color: '#F2EDE8',
                letterSpacing: '-0.03em',
                lineHeight: 0.88,
                marginLeft: '0',
              }}
            >
              PICK.
            </p>
            <p
              className="font-display"
              style={{
                fontSize: 'clamp(64px, 12vw, 160px)',
                color: '#F2EDE8',
                letterSpacing: '-0.03em',
                lineHeight: 0.88,
                marginLeft: 'clamp(40px, 8vw, 120px)',
                opacity: 0.6,
              }}
            >
              PLAY.
            </p>
            <p
              className="font-display"
              style={{
                fontSize: 'clamp(64px, 12vw, 160px)',
                color: '#F2EDE8',
                letterSpacing: '-0.03em',
                lineHeight: 0.88,
                marginLeft: 'clamp(80px, 16vw, 240px)',
              }}
            >
              PROVE<span style={{ color: '#E83125' }}>.</span>
            </p>
          </div>
        </div>
      </div>

      {/* ─── WAITLIST SECTION ────────────────────────────────────── */}
      <div
        style={{
          padding: '80px 24px 120px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h2
            className="font-display reveal"
            style={{
              fontSize: 'clamp(36px, 5vw, 56px)',
              color: '#F2EDE8',
              marginBottom: '16px',
              letterSpacing: '-0.02em',
              lineHeight: 1.05,
            }}
          >
            READY TO PICK YOUR XI?
          </h2>
          <p
            className="font-body reveal"
            style={{
              fontSize: '16px',
              color: 'rgba(242, 237, 232, 0.5)',
              marginBottom: '40px',
              maxWidth: '420px',
              margin: '0 auto 40px',
              lineHeight: 1.5,
            }}
          >
            Join the waitlist. Your first contest is free when we launch.
          </p>
          <WaitlistForm />
          <p
            className="font-mono reveal"
            style={{
              fontSize: '11px',
              color: 'rgba(242, 237, 232, 0.25)',
              marginTop: '20px',
              textAlign: 'center',
            }}
          >
            One email. Only when contests go live.
          </p>
        </div>
      </div>

      {/* ─── BOTTOM BAR ──────────────────────────────────────────── */}
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 24px 48px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div
          style={{
            borderTop: '1px solid rgba(242, 237, 232, 0.06)',
            paddingTop: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <p
            className="font-body"
            style={{
              fontSize: '12px',
              color: 'rgba(242, 237, 232, 0.25)',
            }}
          >
            &copy; 2025 Piker. Built on Base.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <img
              src="/images/Piker-silver.png"
              alt="Piker"
              style={{
                height: '20px',
                width: 'auto',
                opacity: 0.25,
              }}
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
