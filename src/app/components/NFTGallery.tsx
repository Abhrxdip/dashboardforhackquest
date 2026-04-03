import React, { useRef } from 'react';

interface NFTCard {
  id: number;
  icon: string;
  name: string;
  rarity: 'LEGENDARY' | 'EPIC' | 'RARE' | 'locked';
  solanaNote: string;
  locked?: boolean;
}

const rarityStyles: Record<string, { color: string; bg: string; border: string }> = {
  LEGENDARY: { color: '#FFD700', bg: 'rgba(255,215,0,0.1)', border: 'rgba(255,215,0,0.3)' },
  EPIC: { color: '#7B2FFF', bg: 'rgba(123,47,255,0.1)', border: 'rgba(123,47,255,0.3)' },
  RARE: { color: '#3B82F6', bg: 'rgba(59,130,246,0.1)', border: 'rgba(59,130,246,0.3)' },
  locked: { color: '#4A6A4A', bg: 'rgba(74,106,74,0.08)', border: 'rgba(74,106,74,0.15)' },
};

const nftCards: NFTCard[] = [
  { id: 1, icon: '🏆', name: 'First Blood', rarity: 'LEGENDARY', solanaNote: 'SOL · Minted' },
  { id: 2, icon: '🔥', name: 'Speed Demon', rarity: 'EPIC', solanaNote: 'SOL · Minted' },
  { id: 3, icon: '💎', name: 'Code Wizard', rarity: 'LEGENDARY', solanaNote: 'SOL · Minted' },
  { id: 4, icon: '🚀', name: 'Deployer', rarity: 'RARE', solanaNote: 'SOL · Minted' },
  { id: 5, icon: '⚡', name: 'Flash Hacker', rarity: 'EPIC', solanaNote: 'SOL · Minted' },
  { id: 6, icon: '🌐', name: 'Solana OG', rarity: 'LEGENDARY', solanaNote: 'SOL · Minted' },
  { id: 7, icon: '🛡️', name: 'Bug Slayer', rarity: 'RARE', solanaNote: 'SOL · Minted' },
  { id: 8, icon: '🔮', name: '???', rarity: 'locked', solanaNote: 'Locked · 5 quests', locked: true },
];

function NFTCard({ card }: { card: NFTCard }) {
  const rarity = rarityStyles[card.rarity];
  return (
    <div
      className="hq-nft-card"
      style={{
        flexShrink: 0,
        width: '180px',
        background: 'rgba(0,255,65,0.04)',
        border: `1px solid rgba(0,255,65,0.12)`,
        borderRadius: '16px',
        padding: '24px 16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '10px',
        opacity: card.locked ? 0.4 : 1,
        ...(card.locked ? { borderStyle: 'dashed' } : {}),
      }}
    >
      {/* Icon */}
      <div
        style={{
          fontSize: '36px',
          lineHeight: 1,
          filter: card.locked ? 'grayscale(1)' : 'none',
        }}
      >
        {card.icon}
      </div>

      {/* NFT name */}
      <div
        style={{
          fontFamily: 'Outfit, sans-serif',
          fontSize: '13px',
          fontWeight: 600,
          color: '#E8F5E8',
          textAlign: 'center',
        }}
      >
        {card.name}
      </div>

      {/* Rarity pill */}
      <div
        style={{
          background: rarity.bg,
          border: `1px solid ${rarity.border}`,
          borderRadius: '20px',
          padding: '3px 12px',
          fontFamily: 'Share Tech Mono, monospace',
          fontSize: '10px',
          letterSpacing: '1px',
          color: rarity.color,
        }}
      >
        {card.rarity === 'locked' ? 'LOCKED' : card.rarity}
      </div>

      {/* Solana note */}
      <div
        style={{
          fontFamily: 'Share Tech Mono, monospace',
          fontSize: '9px',
          letterSpacing: '0.5px',
          color: '#4A6A4A',
          textAlign: 'center',
        }}
      >
        {card.solanaNote}
      </div>
    </div>
  );
}

export function NFTGallery() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section
      style={{
        background: '#080D08',
        padding: '80px 80px',
      }}
    >
      {/* Section header */}
      <div style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div
            style={{
              fontFamily: 'Share Tech Mono, monospace',
              fontSize: '11px',
              letterSpacing: '4px',
              color: '#4A6A4A',
              marginBottom: '8px',
            }}
          >
            // NFT_ACHIEVEMENTS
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
            ACHIEVEMENT GALLERY
          </h2>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <span
            style={{
              fontFamily: 'Share Tech Mono, monospace',
              fontSize: '10px',
              letterSpacing: '2px',
              color: '#4A6A4A',
            }}
          >
            7 / 8 UNLOCKED
          </span>
          <div
            style={{
              background: 'rgba(0,255,65,0.08)',
              border: '1px solid rgba(0,255,65,0.2)',
              borderRadius: '20px',
              padding: '6px 16px',
              fontFamily: 'Outfit, sans-serif',
              fontSize: '12px',
              fontWeight: 600,
              color: '#00FF41',
              cursor: 'pointer',
            }}
          >
            View All →
          </div>
        </div>
      </div>

      {/* Scroll container */}
      <div
        ref={scrollRef}
        className="hq-scroll-hidden"
        style={{
          display: 'flex',
          gap: '16px',
          overflowX: 'auto',
          paddingBottom: '12px',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {nftCards.map((card) => (
          <NFTCard key={card.id} card={card} />
        ))}
      </div>

      {/* Scroll hint */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          marginTop: '20px',
          gap: '6px',
        }}
      >
        {nftCards.map((_, i) => (
          <div
            key={i}
            style={{
              width: i < 4 ? '20px' : '6px',
              height: '3px',
              borderRadius: '2px',
              background: i === 0 ? '#00FF41' : 'rgba(0,255,65,0.2)',
              transition: 'all 0.3s',
            }}
          />
        ))}
      </div>
    </section>
  );
}