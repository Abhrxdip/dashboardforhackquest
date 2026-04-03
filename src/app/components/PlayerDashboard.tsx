import React, { useRef, useEffect, useState } from 'react';

// ── Sparkline SVG ──────────────────────────────────────────────────────────
function Sparkline({
  points,
  color,
  width = 180,
  height = 40,
}: {
  points: string;
  color: string;
  width?: number;
  height?: number;
}) {
  const fill = `${color}18`;
  // Build a closed fill path from the points
  const pts = points.split(' ').map((p) => p.split(',').map(Number));
  const last = pts[pts.length - 1];
  const first = pts[0];
  const fillPath =
    `M${first[0]},${height} ` +
    pts.map(([x, y]) => `L${x},${y}`).join(' ') +
    ` L${last[0]},${height} Z`;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none">
      <path d={fillPath} fill={fill} />
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

// ── Stat Bar ──────────────────────────────────────────────────────────────
function StatBar({
  icon,
  label,
  value,
  color,
  percent,
  animate,
}: {
  icon: string;
  label: string;
  value: string;
  color: string;
  percent: number;
  animate: boolean;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span
          style={{
            fontFamily: 'Share Tech Mono, monospace',
            fontSize: '10px',
            letterSpacing: '2px',
            color: '#4A6A4A',
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
          }}
        >
          <span>{icon}</span> {label}
        </span>
        <span
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '11px',
            fontWeight: 700,
            color: color,
          }}
        >
          {value}
        </span>
      </div>
      <div
        style={{
          height: '6px',
          background: 'rgba(255,255,255,0.05)',
          borderRadius: '3px',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            borderRadius: '3px',
            width: animate ? `${percent}%` : '0%',
            background:
              color === '#7B2FFF'
                ? 'linear-gradient(90deg, #5B0FDF, #7B2FFF)'
                : color === '#FF6B00'
                ? 'linear-gradient(90deg, #C44B00, #FF6B00)'
                : `linear-gradient(90deg, #00A328, #00FF41)`,
            transition: 'width 1s ease',
          }}
        />
      </div>
    </div>
  );
}

// ── Progress Item ─────────────────────────────────────────────────────────
function ProgressItem({
  label,
  percent,
  animate,
}: {
  label: string;
  percent: number;
  animate: boolean;
}) {
  const getColor = (p: number) => {
    if (p === 100) return '#00FF41';
    if (p >= 75) return '#00FF41';
    if (p >= 40) return '#FFD700';
    return '#FF6B00';
  };
  const color = getColor(percent);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span
          style={{
            fontFamily: 'Share Tech Mono, monospace',
            fontSize: '10px',
            letterSpacing: '1px',
            color: '#4A6A4A',
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '10px',
            fontWeight: 700,
            color: color,
          }}
        >
          {percent}%
        </span>
      </div>
      <div
        style={{
          height: '5px',
          background: 'rgba(255,255,255,0.05)',
          borderRadius: '2.5px',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            borderRadius: '2.5px',
            width: animate ? `${percent}%` : '0%',
            background: percent === 100
              ? `linear-gradient(90deg, #00A328, #00FF41)`
              : `linear-gradient(90deg, ${color}88, ${color})`,
            transition: 'width 1.2s ease',
          }}
        />
      </div>
    </div>
  );
}

// ── Avatar SVG ────────────────────────────────────────────────────────────
function GameAvatar() {
  return (
    <svg width="160" height="220" viewBox="0 0 160 220" fill="none">
      {/* Glow layer */}
      <defs>
        <radialGradient id="avatarGlow" cx="50%" cy="80%" r="50%">
          <stop offset="0%" stopColor="#00FF41" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#00FF41" stopOpacity="0" />
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Background glow */}
      <ellipse cx="80" cy="200" rx="70" ry="30" fill="url(#avatarGlow)" />
      {/* Body */}
      <rect
        x="40"
        y="120"
        width="80"
        height="90"
        rx="8"
        fill="rgba(0,255,65,0.04)"
        stroke="#00FF41"
        strokeWidth="1"
        filter="url(#glow)"
      />
      {/* Chest detail */}
      <rect
        x="55"
        y="135"
        width="50"
        height="30"
        rx="4"
        fill="rgba(0,255,65,0.08)"
        stroke="rgba(0,255,65,0.4)"
        strokeWidth="0.5"
      />
      {/* Chest icon */}
      <text x="80" y="157" textAnchor="middle" fontSize="16" fill="#00FF41">
        ⚡
      </text>
      {/* Neck */}
      <rect x="70" y="105" width="20" height="18" rx="4" fill="rgba(0,255,65,0.06)" stroke="#00FF41" strokeWidth="0.8" />
      {/* Head */}
      <circle
        cx="80"
        cy="78"
        r="35"
        fill="rgba(0,255,65,0.04)"
        stroke="#00FF41"
        strokeWidth="1.5"
        filter="url(#glow)"
      />
      {/* Visor */}
      <rect
        x="55"
        y="65"
        width="50"
        height="18"
        rx="6"
        fill="rgba(0,255,65,0.15)"
        stroke="rgba(0,255,65,0.6)"
        strokeWidth="0.8"
      />
      {/* Eyes */}
      <rect x="60" y="69" width="14" height="8" rx="3" fill="#00FF41" opacity="0.9" />
      <rect x="86" y="69" width="14" height="8" rx="3" fill="#00FF41" opacity="0.9" />
      {/* Shoulder pads */}
      <rect x="18" y="115" width="24" height="16" rx="4" fill="rgba(0,255,65,0.08)" stroke="rgba(0,255,65,0.35)" strokeWidth="1" />
      <rect x="118" y="115" width="24" height="16" rx="4" fill="rgba(0,255,65,0.08)" stroke="rgba(0,255,65,0.35)" strokeWidth="1" />
      {/* Arms */}
      <rect x="18" y="130" width="22" height="60" rx="6" fill="rgba(0,255,65,0.04)" stroke="rgba(0,255,65,0.2)" strokeWidth="0.8" />
      <rect x="120" y="130" width="22" height="60" rx="6" fill="rgba(0,255,65,0.04)" stroke="rgba(0,255,65,0.2)" strokeWidth="0.8" />
      {/* Floating particles */}
      <circle cx="25" cy="55" r="3" fill="#00FF41" opacity="0.7" style={{ animation: 'float-particle 2.5s ease-in-out infinite' }} />
      <circle cx="138" cy="75" r="2.5" fill="#7B2FFF" opacity="0.8" style={{ animation: 'float-particle 3s ease-in-out infinite 0.5s' }} />
      <circle cx="145" cy="140" r="2" fill="#FFD700" opacity="0.7" style={{ animation: 'float-particle 2s ease-in-out infinite 1s' }} />
    </svg>
  );
}

// ── Main Component ────────────────────────────────────────────────────────
export function PlayerDashboard() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setAnimated(true), 200);
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const statBars = [
    { icon: '⚔️', label: 'BUILD SPEED', value: '78%', color: '#00FF41', percent: 78 },
    { icon: '🛡️', label: 'CODE QUALITY', value: '85%', color: '#00FF41', percent: 85 },
    { icon: '🔮', label: 'INNOVATION', value: '62%', color: '#7B2FFF', percent: 62 },
    { icon: '❤️', label: 'COLLABORATION', value: '91%', color: '#FF6B00', percent: 91 },
    { icon: '📋', label: 'DOCUMENTATION', value: '54%', color: '#00FF41', percent: 54 },
  ];

  const progressItems = [
    { label: 'FEATURE BUILD', percent: 75 },
    { label: 'DEPLOYMENT', percent: 100 },
    { label: 'DOCUMENTATION', percent: 40 },
    { label: 'PITCH READY', percent: 20 },
    { label: 'BUG FIXES', percent: 88 },
    { label: 'DEMO VIDEO', percent: 15 },
    { label: 'HELP TEAMMATES', percent: 95 },
    { label: 'SOLANA INTEGRATION', percent: 60 },
  ];

  const nftBadges = [
    { label: '🏆 CHAMPION', color: '#FFD700', bg: 'rgba(255,215,0,0.1)' },
    { label: '⚡ SPEEDRUN', color: '#00FF41', bg: 'rgba(0,255,65,0.08)' },
    { label: '🔮 INNOVATOR', color: '#7B2FFF', bg: 'rgba(123,47,255,0.1)' },
    { label: '🛡️ DEFENDER', color: '#00FF41', bg: 'rgba(0,255,65,0.08)' },
    { label: '🌐 SOL OG', color: '#9945FF', bg: 'rgba(153,69,255,0.1)' },
    { label: '📡 EARLY BIRD', color: '#FFD700', bg: 'rgba(255,215,0,0.08)' },
  ];

  const xpSparkline = '0,35 25,30 50,32 75,24 100,26 125,18 150,20 175,12 180,8';
  const winSparkline = '0,32 25,28 50,30 75,22 100,24 125,17 150,19 175,10 180,6';

  const cardStyle: React.CSSProperties = {
    background: 'rgba(0,255,65,0.04)',
    border: '1px solid rgba(0,255,65,0.12)',
    borderRadius: '16px',
    padding: '24px',
  };

  return (
    <section
      ref={sectionRef}
      style={{
        background: '#080D08',
        padding: '80px 80px',
      }}
    >
      {/* Section header */}
      <div style={{ marginBottom: '32px' }}>
        <div
          style={{
            fontFamily: 'Share Tech Mono, monospace',
            fontSize: '11px',
            letterSpacing: '4px',
            color: '#4A6A4A',
            marginBottom: '8px',
          }}
        >
          // PLAYER_PROFILE
        </div>
        <h2
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '28px',
            fontWeight: 700,
            letterSpacing: '1px',
            color: '#E8F5E8',
          }}
        >
          PLAYER DASHBOARD
        </h2>
      </div>

      {/* 3-column grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '320px 1fr 300px',
          gap: '24px',
          alignItems: 'start',
        }}
      >
        {/* ── LEFT PANEL ──────────────────────────────── */}
        <div style={cardStyle}>
          {/* Player name & title */}
          <div style={{ marginBottom: '20px' }}>
            <h3
              style={{
                fontFamily: 'Orbitron, sans-serif',
                fontSize: '28px',
                fontWeight: 900,
                letterSpacing: '-1px',
                color: '#FFFFFF',
                marginBottom: '4px',
                lineHeight: 1.2,
              }}
            >
              alex_dev
            </h3>
            <div
              style={{
                fontFamily: 'Share Tech Mono, monospace',
                fontSize: '10px',
                letterSpacing: '2px',
                color: '#4A6A4A',
                textTransform: 'uppercase',
              }}
            >
              ◆ SOLANA HACKATHON SPECIALIST
            </div>
          </div>

          {/* XP / Rank / NFT badges */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: '8px',
              marginBottom: '24px',
            }}
          >
            {[
              { val: '1,240', label: 'XP ON ACCOUNT', color: '#00FF41', bg: 'rgba(0,255,65,0.1)', border: 'rgba(0,255,65,0.2)' },
              { val: '#7', label: 'GLOBAL RANK', color: '#FFD700', bg: 'rgba(255,215,0,0.08)', border: 'rgba(255,215,0,0.2)' },
              { val: '12', label: 'NFT BADGES', color: '#7B2FFF', bg: 'rgba(123,47,255,0.08)', border: 'rgba(123,47,255,0.25)' },
            ].map((badge) => (
              <div
                key={badge.label}
                style={{
                  background: badge.bg,
                  border: `1px solid ${badge.border}`,
                  borderRadius: '12px',
                  padding: '10px 8px',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontFamily: 'Orbitron, sans-serif',
                    fontSize: '18px',
                    fontWeight: 700,
                    color: badge.color,
                    lineHeight: 1,
                    marginBottom: '4px',
                  }}
                >
                  {badge.val}
                </div>
                <div
                  style={{
                    fontFamily: 'Share Tech Mono, monospace',
                    fontSize: '8px',
                    letterSpacing: '1px',
                    color: '#4A6A4A',
                  }}
                >
                  {badge.label}
                </div>
              </div>
            ))}
          </div>

          {/* Stat bars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
            {statBars.map((bar) => (
              <StatBar key={bar.label} {...bar} animate={animated} />
            ))}
          </div>

          {/* Sparkline divider */}
          <div style={{ borderTop: '1px solid rgba(0,255,65,0.08)', paddingTop: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <span
                style={{
                  fontFamily: 'Share Tech Mono, monospace',
                  fontSize: '10px',
                  letterSpacing: '2px',
                  color: '#4A6A4A',
                }}
              >
                XP GROWTH
              </span>
              <div style={{ textAlign: 'right' }}>
                <div
                  style={{
                    fontFamily: 'Orbitron, sans-serif',
                    fontSize: '20px',
                    fontWeight: 700,
                    color: '#00FF41',
                    lineHeight: 1,
                  }}
                >
                  +340 XP
                </div>
                <div
                  style={{
                    fontFamily: 'Share Tech Mono, monospace',
                    fontSize: '10px',
                    color: '#00FF41',
                    opacity: 0.7,
                  }}
                >
                  ▲ +0.94%
                </div>
              </div>
            </div>
            <Sparkline points={xpSparkline} color="#00FF41" />
          </div>
        </div>

        {/* ── CENTER PANEL ─────────────────────────────── */}
        <div
          style={{
            ...cardStyle,
            padding: '0',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          {/* Currency chips */}
          <div
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              display: 'flex',
              gap: '8px',
              zIndex: 2,
            }}
          >
            <div
              style={{
                background: 'rgba(0,255,65,0.1)',
                border: '1px solid rgba(0,255,65,0.2)',
                borderRadius: '20px',
                padding: '5px 12px',
                fontFamily: 'Orbitron, sans-serif',
                fontSize: '12px',
                fontWeight: 700,
                color: '#00FF41',
              }}
            >
              ◆ 420
            </div>
            <div
              style={{
                background: 'rgba(255,215,0,0.08)',
                border: '1px solid rgba(255,215,0,0.2)',
                borderRadius: '20px',
                padding: '5px 12px',
                fontFamily: 'Orbitron, sans-serif',
                fontSize: '12px',
                fontWeight: 700,
                color: '#FFD700',
              }}
            >
              ● 37,300
            </div>
          </div>

          {/* Avatar area */}
          <div
            style={{
              height: '340px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#050A05',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Radial glow at bottom */}
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: '300px',
                height: '150px',
                background: 'radial-gradient(ellipse 100% 100% at 50% 100%, rgba(0,255,65,0.15) 0%, transparent 70%)',
                pointerEvents: 'none',
              }}
            />
            {/* Grid lines */}
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: `${(i + 1) * 16.7}%`,
                  height: '1px',
                  background: 'rgba(0,255,65,0.04)',
                }}
              />
            ))}
            <GameAvatar />
          </div>

          {/* NFT badge strip */}
          <div
            style={{
              padding: '16px 20px',
              background: 'rgba(0,255,65,0.02)',
              borderTop: '1px solid rgba(0,255,65,0.08)',
            }}
          >
            <div
              style={{
                fontFamily: 'Share Tech Mono, monospace',
                fontSize: '10px',
                letterSpacing: '2px',
                color: '#4A6A4A',
                marginBottom: '10px',
              }}
            >
              NFT BADGES
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {nftBadges.map((badge) => (
                <div
                  key={badge.label}
                  style={{
                    background: badge.bg,
                    border: `1px solid ${badge.color}33`,
                    borderRadius: '20px',
                    padding: '4px 10px',
                    fontFamily: 'Share Tech Mono, monospace',
                    fontSize: '9px',
                    letterSpacing: '1px',
                    color: badge.color,
                  }}
                >
                  {badge.label}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── RIGHT PANEL ──────────────────────────────── */}
        <div style={cardStyle}>
          {/* Progress heading */}
          <h4
            style={{
              fontFamily: 'Orbitron, sans-serif',
              fontSize: '16px',
              fontWeight: 700,
              letterSpacing: '1px',
              color: '#E8F5E8',
              marginBottom: '16px',
            }}
          >
            PROGRESS
          </h4>

          {/* Progress items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
            {progressItems.map((item) => (
              <ProgressItem key={item.label} {...item} animate={animated} />
            ))}
          </div>

          {/* Trophy section */}
          <div
            style={{
              borderTop: '1px solid rgba(0,255,65,0.08)',
              paddingTop: '16px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '10px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '18px' }}>🏆</span>
                <div>
                  <div
                    style={{
                      fontFamily: 'Orbitron, sans-serif',
                      fontSize: '18px',
                      fontWeight: 700,
                      color: '#FF6B00',
                      lineHeight: 1,
                    }}
                  >
                    29.70%
                  </div>
                  <div
                    style={{
                      fontFamily: 'Share Tech Mono, monospace',
                      fontSize: '9px',
                      letterSpacing: '2px',
                      color: '#4A6A4A',
                    }}
                  >
                    WIN PERCENTAGE
                  </div>
                </div>
              </div>
              <div
                style={{
                  background: 'rgba(255,107,0,0.1)',
                  border: '1px solid rgba(255,107,0,0.25)',
                  borderRadius: '20px',
                  padding: '3px 10px',
                  fontFamily: 'Share Tech Mono, monospace',
                  fontSize: '10px',
                  color: '#FF6B00',
                }}
              >
                ▲ +1.22%
              </div>
            </div>
            <Sparkline points={winSparkline} color="#FF6B00" />
          </div>
        </div>
      </div>
    </section>
  );
}
