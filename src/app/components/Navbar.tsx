import React, { useState, useEffect } from 'react';

export function Navbar() {
  const [activeLink, setActiveLink] = useState('Quests');

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '68px',
        background: 'rgba(5,10,5,0.85)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(0,255,65,0.12)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        padding: '0 40px',
      }}
    >
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: '0 0 auto' }}>
        <div
          style={{
            width: '36px',
            height: '36px',
            background: 'rgba(0,255,65,0.12)',
            border: '1px solid rgba(0,255,65,0.35)',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '13px',
            fontWeight: 700,
            color: '#00FF41',
            animation: 'glow-pulse 3s ease-in-out infinite',
          }}
        >
          HQ
        </div>
        <span
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '16px',
            fontWeight: 700,
            color: '#00FF41',
            letterSpacing: '2px',
          }}
        >
          HACKQUEST
        </span>
      </div>

      {/* Center nav links */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          gap: '36px',
        }}
      >
        {['Quests', 'Leaderboard', 'Achievements', 'Activity'].map((link) => (
          <a
            key={link}
            href="#"
            onClick={(e) => { e.preventDefault(); setActiveLink(link); }}
            style={{
              fontFamily: 'Outfit, sans-serif',
              fontSize: '14px',
              fontWeight: 500,
              color: activeLink === link ? '#00FF41' : '#4A6A4A',
              textDecoration: 'none',
              cursor: 'pointer',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => {
              if (activeLink !== link) (e.currentTarget as HTMLAnchorElement).style.color = '#00FF41';
            }}
            onMouseLeave={(e) => {
              if (activeLink !== link) (e.currentTarget as HTMLAnchorElement).style.color = '#4A6A4A';
            }}
          >
            {link}
          </a>
        ))}
      </div>

      {/* Right side */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: '0 0 auto' }}>
        <button
          style={{
            background: 'transparent',
            border: '1px solid rgba(0,255,65,0.2)',
            borderRadius: '20px',
            padding: '8px 18px',
            color: '#00FF41',
            fontFamily: 'Outfit, sans-serif',
            fontSize: '13px',
            fontWeight: 500,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'background 0.2s, border-color 0.2s',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = 'rgba(0,255,65,0.08)';
            (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(0,255,65,0.4)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
            (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(0,255,65,0.2)';
          }}
        >
          ⚡ Connect Phantom
        </button>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(0,255,65,0.04)',
            border: '1px solid rgba(0,255,65,0.15)',
            borderRadius: '20px',
            padding: '4px 12px 4px 4px',
            boxShadow: '0 0 8px rgba(0,255,65,0.2)',
          }}
        >
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #00FF41 0%, #7B2FFF 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '13px',
            }}
          >
            👾
          </div>
          <span
            style={{
              fontFamily: 'Outfit, sans-serif',
              fontSize: '13px',
              fontWeight: 500,
              color: '#E8F5E8',
            }}
          >
            alex_dev
          </span>
        </div>
      </div>
    </nav>
  );
}
