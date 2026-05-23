import { Crown, ArrowUpRight, ChevronUp, ChevronDown, Trophy } from 'lucide-react';

/* ─── TILE SHELL ─────────────────────────────────────────────────── */

function TileShell({
  children,
  className = "",
  hover = true,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-3xl border p-6 transition duration-500 ${
        hover
          ? "hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,0,0,0.3)]"
          : ""
      } ${className}`}
      style={{
        borderColor: "rgba(255,255,255,0.06)",
        backgroundColor: "#161410",
        ...style,
      }}
    >
      {hover && (
        <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
      )}
      {children}
    </div>
  );
}

/* ─── FEATURED MATCH TILE ────────────────────────────────────────── */

function FeaturedMatchTile() {
  return (
    <TileShell className="col-span-12 md:col-span-8 md:row-span-2">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between">
          <span className="font-plex text-[11px]" style={{ color: "#888" }}>
            Featured · T20 International
          </span>
          <span
            className="flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-plex text-[11px] font-medium"
            style={{ background: "rgba(232,49,37,0.1)", color: "#E83125" }}
          >
            <span className="relative flex h-1.5 w-1.5">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                style={{ backgroundColor: "#E83125" }}
              />
              <span
                className="relative inline-flex h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: "#E83125" }}
              />
            </span>
            Live · 42:18
          </span>
        </div>

        <div className="mt-5 grid flex-1 grid-cols-3 items-center gap-2 md:mt-7 md:gap-4">
          <TeamBlock
            src="/ICC-team-logos/India.jpg"
            name="India"
            line="186 / 4"
            sub="16.2 ov"
          />
          <div className="text-center">
            <div className="font-plex text-[10px] italic md:text-xs" style={{ color: "#666" }}>
              vs
            </div>
            <div
              className="mt-1 font-dm text-lg font-bold tabular-nums md:mt-2 md:text-2xl"
              style={{ color: "#E8E0D0" }}
            >
              India by 44
            </div>
            <div
              className="mt-0.5 font-plex text-[9px] md:mt-1 md:text-[11px]"
              style={{ color: "#555" }}
            >
              Required RR · 11.2
            </div>
          </div>
          <TeamBlock
            src="/ICC-team-logos/Australia.jpg"
            name="Australia"
            line="142 / 8"
            sub="15.4 ov"
          />
        </div>

        <div
          className="mt-5 flex items-end justify-between border-t pt-4"
          style={{ borderColor: "rgba(255,255,255,0.06)" }}
        >
          <div className="grid grid-cols-3 gap-6">
            <Metric label="Pool" value="$2,840" />
            <Metric label="Entries" value="3,420" />
            <Metric label="Stake" value="$5–$50" />
          </div>
          <a
            href="/match/ipl2026-66"
            className="flex items-center gap-1.5 rounded-full px-4 py-2 font-dm text-xs font-semibold transition hover:opacity-85"
            style={{ backgroundColor: "#F2EDE8", color: "#1A1A1A" }}
          >
            Watch
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </TileShell>
  );
}

function TeamBlock({
  src,
  name,
  line,
  sub,
}: {
  src: string;
  name: string;
  line: string;
  sub: string;
}) {
  return (
    <div
      className="flex flex-col items-center gap-1 text-center md:gap-2"
      style={{ animation: "pk-pop-in 0.6s ease-out" }}
    >
      <div
        className="grid h-12 w-12 place-items-center overflow-hidden rounded-full border md:h-16 md:w-16"
        style={{
          borderColor: "rgba(255,255,255,0.06)",
          backgroundColor: "#1C1C1C",
        }}
      >
        <img src={src} alt={name} className="h-full w-full object-cover" />
      </div>
      <div
        className="font-dm text-xs font-semibold md:text-sm"
        style={{ color: "#E8E0D0" }}
      >
        {name}
      </div>
      <div
        className="font-dm text-base font-bold tabular-nums leading-none md:text-lg"
        style={{ color: "#E8E0D0" }}
      >
        {line}
      </div>
      <div className="font-plex text-[9px] md:text-[10px]" style={{ color: "#555" }}>
        {sub}
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-plex text-[10px]" style={{ color: "#555" }}>
        {label}
      </div>
      <div
        className="font-dm text-base font-semibold tabular-nums"
        style={{ color: "#E8E0D0" }}
      >
        {value}
      </div>
    </div>
  );
}

/* ─── PAYOUT TILE ────────────────────────────────────────────────── */

function PayoutTile() {
  return (
    <div
      className="group relative col-span-12 overflow-hidden rounded-3xl p-6 transition duration-500 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,0,0,0.3)] md:col-span-4 md:row-span-2"
      style={{ backgroundColor: "#E8E4D9", color: "#1A1A1A" }}
    >
      <div
        className="absolute right-0 top-0 h-32 w-32 -translate-y-1/2 translate-x-1/2 rounded-2xl border"
        style={{ borderColor: "rgba(0,0,0,0.08)" }}
      />
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black to-transparent transition-transform group-hover:translate-x-full" style={{ transitionDuration: '2000ms' }} />
      </div>
      <div className="relative z-10 flex h-full flex-col justify-between">
        <span className="font-plex text-[11px]" style={{ color: "#888" }}>
          Latest payout
        </span>
        <div>
          <div
            className="font-display text-5xl font-bold leading-none tabular-nums tracking-tight md:text-6xl"
            style={{ color: "#1A1A1A" }}
          >
            +$24.50
          </div>
          <div className="mt-3 font-dm text-sm" style={{ color: "#666" }}>
            Confirmed in 0.4s · Your wallet
          </div>
          <div
            className="mt-5 flex items-center justify-between rounded-2xl px-3 py-2"
            style={{ backgroundColor: "rgba(0,0,0,0.04)" }}
          >
            <div className="flex items-center gap-2">
              <img
                src="/token/usdc.png"
                alt=""
                width={16}
                height={16}
                className="rounded-full"
              />
              <span
                className="font-plex text-[11px]"
                style={{ color: "#555" }}
              >
                USDC
              </span>
            </div>
            <span className="font-plex text-[10px]" style={{ color: "#aaa" }}>
              ·
            </span>
            <div className="flex items-center gap-2">
              <span
                className="grid h-4 w-4 place-items-center rounded-sm font-plex text-[9px] font-bold"
                style={{
                  backgroundColor: "rgba(0,0,0,0.06)",
                  color: "#555",
                }}
              >
                B
              </span>
              <span
                className="font-plex text-[11px]"
                style={{ color: "#555" }}
              >
                Base
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── CAPTAIN TILE ───────────────────────────────────────────────── */

function CaptainTile() {
  return (
    <TileShell className="col-span-6 md:col-span-3">
      <div className="flex h-full flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-plex text-[11px]" style={{ color: "#888" }}>
            Captain
          </span>
          <span style={{ animation: "pk-float 3s ease-in-out infinite" }}>
            <Crown className="h-4 w-4" style={{ color: "#C4A35A" }} />
          </span>
        </div>
        <div>
          <div className="flex items-baseline gap-2">
            <span
              className="font-dm text-3xl font-bold leading-none tabular-nums"
              style={{ color: "#E8E0D0" }}
            >
              2×
            </span>
            <span className="font-plex text-[11px]" style={{ color: "#888" }}>
              points
            </span>
          </div>
          <div
            className="mt-2 truncate font-dm text-sm font-semibold"
            style={{ color: "#E8E0D0" }}
          >
            V. Kohli
          </div>
          <div className="font-plex text-[11px]" style={{ color: "#888" }}>
            10.5 cr · IND
          </div>
        </div>
      </div>
    </TileShell>
  );
}

/* ─── VICE TILE ──────────────────────────────────────────────────── */

function ViceTile() {
  return (
    <TileShell className="col-span-6 md:col-span-3">
      <div className="flex h-full flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-plex text-[11px]" style={{ color: "#888" }}>
            Vice captain
          </span>
          <span
            className="rounded-full px-2 py-0.5 font-plex text-[10px] font-semibold tabular-nums"
            style={{ backgroundColor: "#F2EDE8", color: "#1A1A1A" }}
          >
            1.5×
          </span>
        </div>
        <div>
          <div
            className="font-dm text-sm font-semibold"
            style={{ color: "#E8E0D0" }}
          >
            J. Bumrah
          </div>
          <div className="font-plex text-[11px]" style={{ color: "#888" }}>
            9.5 cr · IND · Bowler
          </div>
        </div>
      </div>
    </TileShell>
  );
}

/* ─── EDITORIAL MOMENT TILE ──────────────────────────────────────── */

function EditorialMomentTile() {
  const portraitSeed = "Jasprit Bumrah";
  const amount = "+$847";

  return (
    <TileShell className="col-span-12 md:col-span-6">
      <div className="flex h-full flex-col justify-between md:flex-row md:items-center md:gap-6">
        <div className="min-w-0">
          <span className="font-plex text-[11px]" style={{ color: "#888" }}>
            Last match, 18th over
          </span>
          <h3
            className="mt-1.5 font-dm text-base font-bold leading-snug md:text-lg"
            style={{ color: "#E8E0D0" }}
          >
            Bumrah took 5/22 in three overs.
            <br />
            <span className="font-medium" style={{ color: "#888" }}>
              @dhoniarmy captained him.
            </span>
          </h3>
        </div>
        <div className="flex shrink-0 items-center gap-3 md:flex-col md:items-end md:gap-1.5">
          <img
            src={`https://api.dicebear.com/9.x/personas/svg?seed=${encodeURIComponent(
              portraitSeed
            )}&size=96&backgroundColor=d6f2e1`}
            alt={portraitSeed}
            width={48}
            height={48}
            className="rounded-full"
            style={{ boxShadow: "0 0 0 2px rgba(74,222,128,0.3)" }}
          />
          <div className="md:text-right">
            <div
              className="font-dm text-2xl font-bold tabular-nums leading-none"
              style={{ color: "#4ADE80" }}
            >
              {amount}
            </div>
            <div
              className="mt-1 font-plex text-[10px]"
              style={{ color: "#888" }}
            >
              Hit her wallet · 0.4s
            </div>
          </div>
        </div>
      </div>
    </TileShell>
  );
}

/* ─── ROSTER TILE ────────────────────────────────────────────────── */

function RosterTile() {
  const teams = [
    "/IPL-team-logos/Mumbai Indians.jpg",
    "/IPL-team-logos/Chennai Super kings.jpg",
    "/IPL-team-logos/Royal Challengers bangalore.jpg",
    "/IPL-team-logos/Kolkata knight riders.jpg",
    "/IPL-team-logos/Delhi Capitals.jpg",
    "/IPL-team-logos/Sunrisers hyderabad.jpg",
    "/ICC-team-logos/India.jpg",
    "/ICC-team-logos/Australia.jpg",
    "/ICC-team-logos/England.jpg",
    "/ICC-team-logos/Pakistan.jpg",
    "/ICC-team-logos/South Africa.jpg",
    "/ICC-team-logos/Newzealand.jpg",
  ];
  return (
    <TileShell
      className="col-span-12 md:col-span-6 md:row-span-2"
      style={{ backgroundColor: "#1C1C1C" }}
    >
      <div className="flex h-full flex-col">
        <span className="font-plex text-[11px]" style={{ color: "#888" }}>
          From the IPL · From the ICC
        </span>
        <h3
          className="mt-2 font-dm text-3xl font-bold tracking-tight md:text-4xl"
          style={{ color: "#E8E0D0" }}
        >
          18 teams.
          <br />
          <span className="italic" style={{ color: "#E83125" }}>
            One wallet.
          </span>
        </h3>
        <div className="mt-6 grid flex-1 grid-cols-4 gap-2 sm:grid-cols-6">
          {teams.map((t, i) => (
            <div
              key={t}
              className="aspect-square overflow-hidden rounded-xl border transition hover:scale-105"
              style={{
                borderColor: "rgba(255,255,255,0.06)",
                backgroundColor: "#161410",
                animation: `pk-pop-in 0.55s ease-out ${i * 45}ms both`,
              }}
            >
              <img src={t} alt="" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </TileShell>
  );
}

/* ─── LEADERBOARD TILE ───────────────────────────────────────────── */

type LbRow = {
  id: string;
  handle: string;
  score: number;
  isYou?: boolean;
  prevIdx?: number;
  bumpedAt?: number;
};

function LeaderboardTile() {
  const entries: LbRow[] = [
    { id: "dhoniarmy", handle: "@dhoniarmy", score: 287.4, prevIdx: 0 },
    { id: "kohliforever", handle: "@kohliforever", score: 264.2, prevIdx: 1 },
    { id: "gully2lords", handle: "@gully_to_lords", score: 251.7, prevIdx: 2 },
    {
      id: "you",
      handle: "@you",
      score: 247.3,
      isYou: true,
      prevIdx: 3,
    },
    { id: "yorker_dad", handle: "@yorker_dad", score: 239.8, prevIdx: 4 },
  ];

  const poolLabel = "$2,840";
  const ROW = 38;

  return (
    <TileShell className="col-span-12 md:col-span-6 md:row-span-2">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between">
          <div
            className="flex items-center gap-2 font-plex text-[11px]"
            style={{ color: "#888" }}
          >
            <Trophy className="h-3.5 w-3.5" style={{ color: "#C4A35A" }} />
            Live leaderboard
          </div>
          <span
            className="rounded-full px-2 py-0.5 font-plex text-[11px] font-semibold tabular-nums"
            style={{ backgroundColor: "#1C1C1C", color: "#E8E0D0" }}
          >
            {poolLabel} pool
          </span>
        </div>

        <div
          className="relative mt-4 flex-1"
          style={{ minHeight: `${ROW * entries.length}px` }}
        >
          {entries.map((e, idx) => {
            const delta = (e.prevIdx ?? idx) - idx;
            return (
              <div
                key={e.id}
                className="absolute left-0 right-0 flex h-9 items-center gap-2.5 rounded-xl px-3"
                style={{
                  top: `${idx * ROW}px`,
                  transition:
                    "top 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
                  animation: e.bumpedAt
                    ? `pk-flash 0.9s ease-out`
                    : undefined,
                  ...(e.isYou
                    ? {
                        border: "2px solid rgba(232,49,37,0.3)",
                        backgroundColor: "rgba(232,49,37,0.05)",
                      }
                    : { backgroundColor: "#1C1C1C" }),
                }}
              >
                <span
                  className="w-3 text-center font-plex text-[11px] tabular-nums"
                  style={{ color: "#888" }}
                >
                  {idx + 1}
                </span>
                <span className="w-3 text-center">
                  {delta > 0 && (
                    <ChevronUp
                      className="h-3 w-3"
                      style={{ color: "#E8E0D0" }}
                    />
                  )}
                  {delta < 0 && (
                    <ChevronDown
                      className="h-3 w-3"
                      style={{ color: "#E83125" }}
                    />
                  )}
                  {delta === 0 && (
                    <span style={{ color: "rgba(255,255,255,0.15)" }}>·</span>
                  )}
                </span>
                <img
                  src={`https://api.dicebear.com/9.x/pixel-art/svg?seed=${encodeURIComponent(
                    e.handle.replace("@", "")
                  )}&size=64`}
                  alt={e.handle}
                  width={28}
                  height={28}
                  className="rounded-full"
                />
                <span
                  className={`flex-1 truncate font-dm text-sm ${
                    e.isYou
                      ? "font-semibold italic"
                      : "font-medium"
                  }`}
                  style={{ color: "#E8E0D0" }}
                >
                  {e.handle}
                  {e.isYou && (
                    <span
                      className="ml-1.5 rounded-md px-1 py-px font-plex text-[9px] font-bold"
                      style={{
                        backgroundColor: "rgba(232,49,37,0.15)",
                        color: "#E83125",
                      }}
                    >
                      YOU
                    </span>
                  )}
                </span>
                <span
                  className="font-dm text-sm font-semibold tabular-nums"
                  style={{ color: "#E8E0D0" }}
                >
                  {e.score.toFixed(1)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </TileShell>
  );
}

/* ─── CTA TILE ───────────────────────────────────────────────────── */

function CtaTile() {
  return (
    <div
      className="group relative col-span-12 overflow-hidden rounded-3xl p-6 transition duration-500 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,0,0,0.3)]"
      style={{ backgroundColor: "#F2EDE8", color: "#1A1A1A" }}
    >
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black to-transparent transition-transform group-hover:translate-x-full" style={{ transitionDuration: '2000ms' }} />
      </div>
      <div className="relative z-10 flex h-full flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="font-plex text-[11px]" style={{ color: "#888" }}>
            Day-one perk
          </span>
          <h3
            className="mt-1 font-dm text-xl font-bold leading-tight tracking-tight md:text-2xl"
            style={{ color: "#1A1A1A" }}
          >
            Reserve your handle.{" "}
            <span className="italic" style={{ color: "#C4A35A" }}>
              First contest is on us.
            </span>
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href="#cta"
            className="rounded-full px-5 py-2.5 font-dm text-xs font-semibold transition hover:opacity-90"
            style={{ backgroundColor: "#1A1A1A", color: "#F2EDE8" }}
          >
            Get notified →
          </a>
        </div>
      </div>
    </div>
  );
}

/* ─── HOW IT WORKS SECTION ───────────────────────────────────────── */

export default function HowItWorks() {
  return (
    <section className="relative z-10 px-4 md:px-8" style={{ background: "#000" }}>
      <div className="mx-auto max-w-7xl pt-12 pb-16 md:pt-20 md:pb-20">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:auto-rows-[160px]">
          <FeaturedMatchTile />
          <PayoutTile />
          <CaptainTile />
          <ViceTile />
          <EditorialMomentTile />
          <RosterTile />
          <LeaderboardTile />
          <CtaTile />
        </div>
      </div>
    </section>
  );
}
