import { useEffect, useRef, useState } from 'react';

interface SportCard {
  id: number;
  image: string;
  label: string;
}

const CARDS: SportCard[] = [
  { id: 0, image: '/images/cricket-card.png', label: 'CRICKET' },
  { id: 1, image: '/images/football-card.png', label: 'FOOTBALL' },
  { id: 2, image: '/images/basketball-card.png', label: 'BASKETBALL' },
];

// Position configs: [front, mid, back]
const POS = [
  { rotate: -2, x: 0, y: 0, scale: 1, opacity: 1, z: 3, shadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06)' },
  { rotate: 6, x: 30, y: 15, scale: 0.96, opacity: 0.85, z: 2, shadow: '0 10px 30px rgba(0,0,0,0.3)' },
  { rotate: 12, x: 60, y: 30, scale: 0.92, opacity: 0.7, z: 1, shadow: '0 6px 20px rgba(0,0,0,0.2)' },
];

const CYCLE = 3000;
const TRANSITION = 500;

interface SportCardStackProps {
  onActiveChange?: (index: number) => void;
}

export default function SportCardStack({ onActiveChange }: SportCardStackProps) {
  const [order, setOrder] = useState([0, 1, 2]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setOrder((prev) => {
        const next = [prev[1], prev[2], prev[0]];
        onActiveChange?.(CARDS[next[0]].id);
        return next;
      });
    }, CYCLE);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [onActiveChange]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
      {/* Card stack container */}
      <div
        style={{
          position: 'relative',
          width: '300px',
          height: '440px',
          marginLeft: 'auto',
        }}
      >
        {order.map((cardIdx, positionIdx) => {
          const card = CARDS[cardIdx];
          const p = POS[positionIdx];

          return (
            <div
              key={card.id}
              style={{
                position: 'absolute',
                top: '0',
                left: '0',
                width: '260px',
                aspectRatio: '2 / 3',
                borderRadius: '16px',
                overflow: 'hidden',
                transformOrigin: 'bottom center',
                transform: `rotate(${p.rotate}deg) translateX(${p.x}px) translateY(${p.y}px) scale(${p.scale})`,
                opacity: p.opacity,
                zIndex: p.z,
                boxShadow: p.shadow,
                transition: `transform ${TRANSITION}ms cubic-bezier(0.22, 1, 0.36, 1), opacity ${TRANSITION}ms ease, z-index 0ms`,
              }}
            >
              <img
                src={card.image}
                alt={card.label}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'top center',
                  display: 'block',
                }}
              />

              {/* Bottom gradient overlay */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '40%',
                  background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)',
                  pointerEvents: 'none',
                }}
              />

              {/* Sport label */}
              <span
                className="font-plex"
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  fontSize: '10px',
                  letterSpacing: '0.2em',
                  color: 'rgba(255,255,255,0.6)',
                  textTransform: 'uppercase',
                  padding: '12px 14px',
                }}
              >
                {card.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Export card IDs for indicator sync
export { CARDS };
