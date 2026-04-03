import React from 'react';

export function Footer() {
  return (
    <footer
      style={{
        background: '#050A05',
        borderTop: '1px solid rgba(0,255,65,0.08)',
        padding: '48px 80px',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '24px',
        }}
      >
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              background: 'rgba(0,255,65,0.1)',
              border: '1px solid rgba(0,255,65,0.3)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'Orbitron, sans-serif',
              fontSize: '11px',
              fontWeight: 700,
              color: '#00FF41',
            }}
          >
            HQ
          </div>
          <div>
            <div
              style={{
                fontFamily: 'Orbitron, sans-serif',
                fontSize: '14px',
                fontWeight: 700,
                color: '#00FF41',
                letterSpacing: '2px',
              }}
            >
              HACKQUEST
            </div>
            <div
              style={{
                fontFamily: 'Share Tech Mono, monospace',
                fontSize: '9px',
                letterSpacing: '2px',
                color: '#4A6A4A',
              }}
            >
              POWERED BY SOLANA
            </div>
          </div>
        </div>

        {/* Links */}
        <div style={{ display: 'flex', gap: '32px' }}>
          {['Quests', 'Leaderboard', 'Achievements', 'Activity', 'Docs'].map((link) => (
            <a
              key={link}
              href="#"
              style={{
                fontFamily: 'Outfit, sans-serif',
                fontSize: '13px',
                color: '#4A6A4A',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#00FF41')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#4A6A4A')}
            >
              {link}
            </a>
          ))}
        </div>

        {/* Social */}
        <div style={{ display: 'flex', gap: '12px' }}>
          {['𝕏', 'Discord', 'GitHub'].map((s) => (
            <a
              key={s}
              href="#"
              style={{
                fontFamily: 'Outfit, sans-serif',
                fontSize: '12px',
                color: '#4A6A4A',
                textDecoration: 'none',
                background: 'rgba(0,255,65,0.04)',
                border: '1px solid rgba(0,255,65,0.1)',
                borderRadius: '8px',
                padding: '6px 12px',
                transition: 'color 0.2s, border-color 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#00FF41';
                e.currentTarget.style.borderColor = 'rgba(0,255,65,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#4A6A4A';
                e.currentTarget.style.borderColor = 'rgba(0,255,65,0.1)';
              }}
            >
              {s}
            </a>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          borderTop: '1px solid rgba(0,255,65,0.06)',
          marginTop: '32px',
          paddingTop: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <span
          style={{
            fontFamily: 'Share Tech Mono, monospace',
            fontSize: '10px',
            letterSpacing: '1px',
            color: '#2A3A2A',
          }}
        >
          © 2026 HACKQUEST · ALL RIGHTS RESERVED · BUILT ON SOLANA
        </span>
        <span
          style={{
            fontFamily: 'Share Tech Mono, monospace',
            fontSize: '10px',
            letterSpacing: '1px',
            color: '#2A3A2A',
          }}
        >
          v1.4.2-alpha · MAINNET
        </span>
      </div>
    </footer>
  );
}
