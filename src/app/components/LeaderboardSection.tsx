import React, { useState, useEffect, useRef } from 'react';

interface Player {
  id: number;
  rank: number;
  name: string;
  quest: string;
  xp: string;
  move: 'up' | 'down' | 'same';
  emoji: string;
  isYou?: boolean;
}

interface FeedItem {
  id: number;
  icon: string;
  iconBg: string;
  actor: string;
  action: string;
  target: string;
  targetColor: string;
  time: string;
}

const initialPlayers: Player[] = [
  { id: 1, rank: 1, name: 'crypto_sage', quest: 'Solana DeFi Protocol', xp: '4,200 XP', move: 'same', emoji: '🦊' },
  { id: 2, rank: 2, name: 'neon_hacker', quest: 'NFT Marketplace', xp: '3,850 XP', move: 'up', emoji: '🐉' },
  { id: 3, rank: 3, name: 'zk_wizard', quest: 'Zero Knowledge Proof', xp: '3,640 XP', move: 'up', emoji: '🧙' },
  { id: 4, rank: 4, name: 'sol_runner', quest: 'Token Launchpad', xp: '3,210 XP', move: 'down', emoji: '🚀' },
  { id: 5, rank: 5, name: 'byte_queen', quest: 'Cross-chain Bridge', xp: '2,980 XP', move: 'up', emoji: '👑' },
  { id: 6, rank: 6, name: 'ghost_coder', quest: 'Smart Contract Suite', xp: '2,750 XP', move: 'down', emoji: '👻' },
  { id: 7, rank: 7, name: 'alex_dev', quest: 'Solana Integration', xp: '1,240 XP', move: 'up', emoji: '👾', isYou: true },
];

const podiumPlayers = {
  first: { name: 'crypto_sage', xp: '4,200 XP', emoji: '🦊' },
  second: { name: 'neon_hacker', xp: '3,850 XP', emoji: '🐉' },
  third: { name: 'zk_wizard', xp: '3,640 XP', emoji: '🧙' },
};

const feedData: FeedItem[] = [
  { id: 1, icon: '⚡', iconBg: 'rgba(0,255,65,0.15)', actor: 'crypto_sage', action: 'completed quest', target: 'Solana DeFi Mastery', targetColor: '#00FF41', time: '0:23' },
  { id: 2, icon: '🏆', iconBg: 'rgba(255,215,0,0.12)', actor: 'neon_hacker', action: 'minted NFT badge', target: 'Speed Demon', targetColor: '#FFD700', time: '1:05' },
  { id: 3, icon: '🔮', iconBg: 'rgba(123,47,255,0.15)', actor: 'zk_wizard', action: 'unlocked achievement', target: 'Zero Knowledge', targetColor: '#7B2FFF', time: '2:14' },
  { id: 4, icon: '🚀', iconBg: 'rgba(0,255,65,0.15)', actor: 'sol_runner', action: 'leveled up in', target: 'Build Speed', targetColor: '#00FF41', time: '3:30' },
  { id: 5, icon: '💎', iconBg: 'rgba(255,215,0,0.12)', actor: 'byte_queen', action: 'earned legendary', target: 'Code Wizard NFT', targetColor: '#FFD700', time: '4:11' },
  { id: 6, icon: '🛡️', iconBg: 'rgba(255,107,0,0.12)', actor: 'ghost_coder', action: 'completed bounty', target: 'Bug Slayer Quest', targetColor: '#FF6B00', time: '5:47' },
  { id: 7, icon: '⚡', iconBg: 'rgba(0,255,65,0.15)', actor: 'alex_dev', action: 'submitted quest', target: 'Solana Integration', targetColor: '#00FF41', time: '6:22' },
  { id: 8, icon: '🌐', iconBg: 'rgba(123,47,255,0.15)', actor: 'neon_hacker', action: 'deployed to', target: 'Solana Mainnet', targetColor: '#7B2FFF', time: '7:58' },
];

function PodiumBlock({
  position,
  player,
  height,
  borderColor,
  glowColor,
  size,
  isFirst,
}: {
  position: number;
  player: { name: string; xp: string; emoji: string };
  height: number;
  borderColor: string;
  glowColor: string;
  size: number;
  isFirst?: boolean;
}) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: '8px',
      }}
    >
      {/* Player info above block */}
      <div style={{ textAlign: 'center', marginBottom: '4px' }}>
        <div
          style={{
            width: `${size}px`,
            height: `${size}px`,
            borderRadius: '50%',
            border: `2px solid ${borderColor}`,
            background: 'rgba(255,255,255,0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 6px',
            fontSize: `${size * 0.5}px`,
            boxShadow: isFirst ? `0 0 20px ${glowColor}44` : 'none',
            animation: isFirst ? 'podium-glow 2.5s ease-in-out infinite' : 'none',
          }}
        >
          {player.emoji}
        </div>
        <div
          style={{
            fontFamily: 'Outfit, sans-serif',
            fontSize: '12px',
            fontWeight: 600,
            color: '#E8F5E8',
            marginBottom: '2px',
          }}
        >
          {player.name}
        </div>
        <div
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '11px',
            fontWeight: 700,
            color: borderColor,
          }}
        >
          {player.xp}
        </div>
      </div>
      {/* Podium block */}
      <div
        style={{
          width: '80px',
          height: `${height}px`,
          borderRadius: '6px 6px 0 0',
          background: `linear-gradient(180deg, ${glowColor}22 0%, ${glowColor}08 100%)`,
          border: `1px solid ${borderColor}44`,
          borderBottom: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <span
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '36px',
            fontWeight: 900,
            color: `${glowColor}18`,
            lineHeight: 1,
          }}
        >
          {position}
        </span>
      </div>
    </div>
  );
}

export function LeaderboardSection() {
  const [players, setPlayers] = useState(initialPlayers);
  const [feedItems, setFeedItems] = useState<FeedItem[]>([]);
  const feedRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Animate leaderboard positions every 4s
  useEffect(() => {
    const interval = setInterval(() => {
      setPlayers((prev) => {
        const next = [...prev];
        // Randomly swap two adjacent mid-rank players (not rank 1 or the "you" row)
        const swappable = [1, 2, 3, 4, 5]; // indices in array
        const idx = swappable[Math.floor(Math.random() * (swappable.length - 1))];
        const temp = { ...next[idx] };
        next[idx] = {
          ...next[idx + 1],
          rank: temp.rank,
          move: next[idx + 1].xp > temp.xp ? 'up' : 'down',
        };
        next[idx + 1] = {
          ...temp,
          rank: next[idx].rank + 1,
          move: temp.xp > next[idx + 1].xp ? 'down' : 'up',
        };
        return next;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Stagger feed items on mount
  useEffect(() => {
    feedData.forEach((item, i) => {
      setTimeout(() => {
        setFeedItems((prev) => [...prev, item]);
      }, i * 200);
    });
  }, []);

  const cardStyle: React.CSSProperties = {
    background: 'rgba(0,255,65,0.04)',
    border: '1px solid rgba(0,255,65,0.12)',
    borderRadius: '16px',
    overflow: 'hidden',
  };

  return (
    <section
      style={{
        background: '#050A05',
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
          // GLOBAL_RANKINGS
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
          LEADERBOARD
        </h2>
      </div>

      {/* 2-column grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 340px',
          gap: '24px',
          alignItems: 'start',
        }}
      >
        {/* ── LEFT: Leaderboard ─────────────────────── */}
        <div style={cardStyle}>
          {/* Podium */}
          <div
            style={{
              padding: '32px 40px 0',
              background: 'linear-gradient(180deg, rgba(0,255,65,0.03) 0%, transparent 100%)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                gap: '12px',
              }}
            >
              <PodiumBlock
                position={2}
                player={podiumPlayers.second}
                height={56}
                borderColor="#A0A0B0"
                glowColor="#C0C0D0"
                size={52}
              />
              <PodiumBlock
                position={1}
                player={podiumPlayers.first}
                height={80}
                borderColor="#FFD700"
                glowColor="#FFD700"
                size={64}
                isFirst
              />
              <PodiumBlock
                position={3}
                player={podiumPlayers.third}
                height={40}
                borderColor="#CD7F32"
                glowColor="#CD7F32"
                size={52}
              />
            </div>
          </div>

          {/* Ranked rows */}
          <div style={{ padding: '16px' }}>
            {players.map((player) => (
              <div
                key={player.id}
                className="hq-leaderboard-row"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 12px',
                  borderRadius: '10px',
                  marginBottom: '6px',
                  background: player.isYou ? 'rgba(0,255,65,0.06)' : 'transparent',
                  border: player.isYou ? '1px solid rgba(0,255,65,0.35)' : '1px solid transparent',
                }}
              >
                {/* Rank */}
                <span
                  style={{
                    fontFamily: 'Orbitron, sans-serif',
                    fontSize: '13px',
                    fontWeight: 700,
                    color: player.rank <= 3 ? '#FFD700' : '#4A6A4A',
                    width: '24px',
                    flexShrink: 0,
                  }}
                >
                  {player.rank}
                </span>
                {/* Avatar */}
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'rgba(0,255,65,0.08)',
                    border: '1px solid rgba(0,255,65,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '16px',
                    flexShrink: 0,
                  }}
                >
                  {player.emoji}
                </div>
                {/* Name + quest */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: 'Outfit, sans-serif',
                      fontSize: '14px',
                      fontWeight: 600,
                      color: player.isYou ? '#00FF41' : '#E8F5E8',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    {player.name}
                    {player.isYou && (
                      <span
                        style={{
                          fontFamily: 'Share Tech Mono, monospace',
                          fontSize: '9px',
                          letterSpacing: '1px',
                          color: '#00FF41',
                          background: 'rgba(0,255,65,0.1)',
                          border: '1px solid rgba(0,255,65,0.25)',
                          borderRadius: '8px',
                          padding: '1px 6px',
                        }}
                      >
                        YOU
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      fontFamily: 'Share Tech Mono, monospace',
                      fontSize: '10px',
                      letterSpacing: '0.5px',
                      color: '#2A3A2A',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {player.quest}
                  </div>
                </div>
                {/* XP */}
                <span
                  style={{
                    fontFamily: 'Orbitron, sans-serif',
                    fontSize: '13px',
                    fontWeight: 700,
                    color: '#00FF41',
                    flexShrink: 0,
                  }}
                >
                  {player.xp}
                </span>
                {/* Move indicator */}
                <span
                  style={{
                    fontSize: '11px',
                    color:
                      player.move === 'up' ? '#00FF41' : player.move === 'down' ? '#FF4444' : '#4A6A4A',
                    flexShrink: 0,
                    width: '14px',
                    textAlign: 'center',
                  }}
                >
                  {player.move === 'up' ? '▲' : player.move === 'down' ? '▼' : '—'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT: Live Feed ──────────────────────── */}
        <div style={{ ...cardStyle, padding: '24px' }}>
          {/* Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '20px',
            }}
          >
            <div
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#00FF41',
                flexShrink: 0,
                animation: 'pulseDot 1.5s ease-in-out infinite',
              }}
            />
            <h4
              style={{
                fontFamily: 'Orbitron, sans-serif',
                fontSize: '16px',
                fontWeight: 700,
                letterSpacing: '1px',
                color: '#E8F5E8',
              }}
            >
              LIVE FEED
            </h4>
          </div>

          {/* Feed items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {feedItems.map((item, i) => (
              <div
                key={item.id}
                className="hq-feed-item"
                style={{
                  display: 'flex',
                  gap: '10px',
                  alignItems: 'flex-start',
                  animationDelay: `${i * 0.1}s`,
                }}
              >
                {/* Icon */}
                <div
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '8px',
                    background: item.iconBg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '13px',
                    flexShrink: 0,
                  }}
                >
                  {item.icon}
                </div>
                {/* Text + time */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: 'Outfit, sans-serif',
                      fontSize: '12px',
                      color: '#E8F5E8',
                      lineHeight: 1.4,
                    }}
                  >
                    <span style={{ fontWeight: 600 }}>{item.actor}</span>{' '}
                    <span style={{ color: '#4A6A4A' }}>{item.action}</span>{' '}
                    <span style={{ color: item.targetColor }}>{item.target}</span>
                  </div>
                  <div
                    style={{
                      fontFamily: 'Share Tech Mono, monospace',
                      fontSize: '9px',
                      letterSpacing: '1px',
                      color: '#2A3A2A',
                      marginTop: '2px',
                    }}
                  >
                    {item.time}m ago
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}