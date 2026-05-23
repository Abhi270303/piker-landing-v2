import { useState } from 'react';

export default function FAQ() {
  const items = [
    {
      q: "Do I need a crypto wallet?",
      a: "No. Sign in with email or Google and we create a wallet for you automatically. If you already have MetaMask, Rainbow, or Coinbase Wallet, those work too.",
    },
    {
      q: "How are prizes paid out?",
      a: "USDC on Base. Winnings land in your wallet right after the match settles. No withdrawal queue, no manual review.",
    },
    {
      q: "What does a contest cost?",
      a: "Free pools run alongside paid contests from $1 to $50. You only stake what you want, and entries can be refunded any time before lock.",
    },
    {
      q: "Which teams and matches are supported?",
      a: "Day one: ten IPL franchises and eight international sides across T20, ODI, and Test formats. Football, basketball, and kabaddi are next.",
    },
  ];

  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      style={{
        background: '#0D0B0B',
        padding: '120px 24px',
        position: 'relative',
      }}
    >
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2
          className="font-display reveal"
          style={{
            fontSize: 'clamp(40px, 5vw, 64px)',
            color: '#F2EDE8',
            marginBottom: '48px',
            letterSpacing: '-0.02em',
            lineHeight: 1,
          }}
        >
          QUESTIONS?
        </h2>

        <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                style={{
                  overflow: 'hidden',
                  borderRadius: '16px',
                  border: `1px solid ${isOpen ? 'rgba(232, 49, 37, 0.3)' : 'rgba(242, 237, 232, 0.06)'}`,
                  background: isOpen ? 'rgba(232, 49, 37, 0.03)' : '#161414',
                  transition: 'border-color 300ms, background 300ms',
                }}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'background 200ms',
                  }}
                  onMouseEnter={(e) => {
                    if (!isOpen) {
                      (e.currentTarget as HTMLElement).style.background = 'rgba(242, 237, 232, 0.02)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'none';
                  }}
                >
                  <span
                    className="font-dm"
                    style={{
                      fontSize: '16px',
                      fontWeight: 600,
                      color: '#F2EDE8',
                      paddingRight: '16px',
                    }}
                  >
                    {it.q}
                  </span>
                  <span
                    className="font-display flex-shrink-0"
                    style={{
                      fontSize: '24px',
                      fontWeight: 300,
                      color: isOpen ? '#E83125' : 'rgba(242, 237, 232, 0.4)',
                      lineHeight: 1,
                      transition: 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1), color 300ms',
                      transform: isOpen ? 'rotate(135deg)' : 'rotate(0deg)',
                    }}
                  >
                    +
                  </span>
                </button>
                <div
                  style={{
                    display: 'grid',
                    transition: 'grid-template-rows 500ms cubic-bezier(0.22, 1, 0.36, 1), opacity 500ms ease',
                    gridTemplateRows: isOpen ? '1fr' : '0fr',
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <div
                      style={{
                        borderTop: '1px solid rgba(242, 237, 232, 0.06)',
                        padding: '20px 24px 24px',
                      }}
                    >
                      <p
                        className="font-body"
                        style={{
                          fontSize: '15px',
                          color: 'rgba(242, 237, 232, 0.6)',
                          lineHeight: 1.6,
                        }}
                      >
                        {it.a}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
