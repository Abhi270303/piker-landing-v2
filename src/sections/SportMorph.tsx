import { useEffect, useRef, useState, useCallback } from 'react';
import { interpolate } from 'flubber';

// ─── Clean SVG Silhouette Paths (viewBox 0 0 400 600) ───────────────────
// Each is a single closed path ~20–30 points so flubber can interpolate well

// Cricket batsman: standing with bat raised in backlift
const CRICKET_PATH =
  'M200,540 L180,540 L178,420 L176,320 L172,260 L168,220 L160,200 L140,180 L100,140 ' +
  'L80,120 L85,115 L105,133 L140,168 L162,188 L175,195 L178,170 L180,140 ' +
  'L182,100 L186,60 L194,30 L200,20 L206,30 L214,60 L218,100 ' +
  'L220,140 L222,170 L225,195 L238,188 L260,168 L295,133 L315,115 L320,120 ' +
  'L300,140 L260,180 L240,200 L232,220 L228,260 L224,320 L222,420 L220,540 Z';

// Footballer: dynamic sprinting pose
const FOOTBALL_PATH =
  'M200,560 L175,560 L170,480 L165,400 L162,340 L158,300 L150,280 L130,260 ' +
  'L100,230 L75,205 L70,200 L75,195 L100,218 L130,245 L152,262 L160,255 ' +
  'L168,240 L175,220 L182,200 L188,180 L194,160 L198,140 L200,120 ' +
  'L202,100 L204,80 L206,60 L210,45 L218,35 L230,30 L242,35 ' +
  'L250,45 L254,60 L256,80 L258,100 L260,120 L262,140 L266,160 ' +
  'L272,180 L280,200 L290,220 L305,240 L320,260 L335,280 L345,295 ' +
  'L340,300 L325,285 L310,268 L296,252 L284,236 L274,220 L266,205 ' +
  'L260,195 L258,210 L256,240 L254,280 L252,340 L250,420 L248,490 L245,560 Z';

// Basketball player: dribbling pose, bent forward with ball
const BASKETBALL_PATH =
  'M200,560 L180,560 L178,480 L176,400 L174,340 L172,300 L165,280 L150,265 ' +
  'L125,245 L105,228 L100,224 L105,220 L128,236 L152,254 L168,266 L175,260 ' +
  'L182,248 L188,232 L194,212 L198,190 L202,168 L205,148 L206,130 ' +
  'L207,110 L208,90 L210,72 L214,56 L220,44 L228,36 L238,32 ' +
  'L248,34 L256,40 L262,50 L266,64 L268,80 L269,96 ' +
  'L270,112 L270,130 L269,150 L267,172 L264,194 L260,216 L256,238 ' +
  'L252,260 L248,282 L244,310 L240,350 L236,400 L232,460 L228,520 L224,560 Z ' +
  'M240,60 C255,60 268,70 275,85 C282,100 282,118 275,133 ' +
  'C268,148 255,158 240,158 C225,158 212,148 205,133 ' +
  'C198,118 198,100 205,85 C212,70 225,60 240,60 Z';

const PATHS = [CRICKET_PATH, FOOTBALL_PATH, BASKETBALL_PATH];
const SPORT_NAMES = ['CRICKET', 'FOOTBALL', 'BASKETBALL'];

const HOLD_MS = 2800;
const MORPH_MS = 1200;

function cubicOut(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export default function SportMorph() {
  const svgPathRef = useRef<SVGPathElement>(null);
  const sportLabelRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef<number>(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const interpolatorRef = useRef<((t: number) => string) | null>(null);
  const startTimeRef = useRef<number>(0);
  const [sportIndex, setSportIndex] = useState(0);
  const phaseRef = useRef<'hold' | 'morph'>('hold');
  const sportIndexRef = useRef(0);

  const advance = useCallback(() => {
    const currentIdx = sportIndexRef.current;
    const nextIdx = (currentIdx + 1) % PATHS.length;

    interpolatorRef.current = interpolate(PATHS[currentIdx], PATHS[nextIdx], {
      maxSegmentLength: 10,
      string: true,
    });

    phaseRef.current = 'morph';
    startTimeRef.current = performance.now();

    // Fade label out, change, fade in
    if (sportLabelRef.current) {
      sportLabelRef.current.style.transition = 'opacity 300ms ease';
      sportLabelRef.current.style.opacity = '0';
      setTimeout(() => {
        setSportIndex(nextIdx);
        requestAnimationFrame(() => {
          if (sportLabelRef.current) {
            sportLabelRef.current.style.opacity = '0.3';
          }
        });
      }, 300);
    }

    const tick = () => {
      const elapsed = performance.now() - startTimeRef.current;
      const rawT = Math.min(1, elapsed / MORPH_MS);
      const eased = cubicOut(rawT);

      if (interpolatorRef.current && svgPathRef.current) {
        svgPathRef.current.setAttribute('d', interpolatorRef.current(eased));
      }

      if (rawT < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        phaseRef.current = 'hold';
        sportIndexRef.current = nextIdx;

        timeoutRef.current = setTimeout(() => {
          advance();
        }, HOLD_MS);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    if (svgPathRef.current) {
      svgPathRef.current.setAttribute('d', PATHS[0]);
    }

    timeoutRef.current = setTimeout(() => {
      advance();
    }, HOLD_MS);

    return () => {
      cancelAnimationFrame(rafRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [advance]);

  return (
    <div
      style={{
        position: 'absolute',
        right: 0,
        top: 0,
        bottom: 0,
        width: '55%',
        zIndex: 1,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {/* Left edge fade (into the dark bg) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to right, #080808 0%, transparent 60%)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />

      {/* Bottom edge fade */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '192px',
          background: 'linear-gradient(to top, #080808 0%, transparent 100%)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />

      {/* SVG Morph */}
      <svg
        viewBox="0 0 400 600"
        preserveAspectRatio="xMidYMid meet"
        style={{
          position: 'absolute',
          right: '-8%',
          top: '50%',
          transform: 'translateY(-50%)',
          height: '90%',
          width: 'auto',
          opacity: 0.7,
        }}
      >
        <path
          ref={svgPathRef}
          fill="rgba(232,255,71,0.06)"
          stroke="rgba(232,255,71,0.10)"
          strokeWidth="0.5"
        />
      </svg>

      {/* Sport label */}
      <span
        ref={sportLabelRef}
        className="font-mono"
        style={{
          position: 'absolute',
          bottom: '24px',
          right: '32px',
          fontSize: '10px',
          letterSpacing: '0.22em',
          color: 'rgba(232,255,71,0.3)',
          textTransform: 'uppercase',
          transition: 'opacity 300ms ease',
          zIndex: 3,
          opacity: 0.3,
        }}
      >
        {SPORT_NAMES[sportIndex]}
      </span>
    </div>
  );
}
