import React, { useRef, useEffect } from 'react';

interface Particle {
  x: number;
  y: number;
  radius: number;
  color: string;
  opacity: number;
  vx: number;
  vy: number;
}

const featureCards = [
  { icon: '⚡', label: 'Live XP System', sub: 'Earn points in real-time', bg: 'rgba(0,255,65,0.15)' },
  { icon: '🏆', label: 'NFT Achievements', sub: 'Mint on Solana', bg: 'rgba(255,215,0,0.12)' },
  { icon: '🌐', label: 'Solana Powered', sub: 'Ultra-fast transactions', bg: 'rgba(123,47,255,0.15)' },
  { icon: '📡', label: 'Real-time Feed', sub: 'Live activity stream', bg: 'rgba(0,255,65,0.15)' },
];

const stats = [
  { num: '247', label: 'HACKERS' },
  { num: '1,840', label: 'QUESTS DONE' },
  { num: '312', label: 'NFTS MINTED' },
  { num: '48h', label: 'HACKATHON' },
];

export function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();

    const handleResize = () => resize();
    window.addEventListener('resize', handleResize);

    const particles: Particle[] = Array.from({ length: 120 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.5 + 0.5,
      color: Math.random() > 0.72 ? '#7B2FFF' : '#00FF41',
      opacity: Math.random() * 0.38 + 0.08,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
    }));

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();
      });
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        background: '#050A05',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        paddingTop: '68px',
      }}
    >
      {/* Background gradients */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: 'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(0,255,65,0.08) 0%, transparent 70%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: 'radial-gradient(ellipse 45% 45% at 8% 88%, rgba(0,255,65,0.04) 0%, transparent 60%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: 'radial-gradient(ellipse 45% 45% at 92% 12%, rgba(123,47,255,0.06) 0%, transparent 60%)',
        }}
      />

      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      />

      {/* Main content */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          textAlign: 'center',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '0 40px',
        }}
      >
        {/* Ghost text background */}
        <div
          aria-hidden
          style={{
            position: 'absolute',
            top: '-80px',
            left: '50%',
            transform: 'translateX(-50%)',
            fontFamily: 'Orbitron, sans-serif',
            fontSize: 'clamp(60px, 11vw, 140px)',
            fontWeight: 900,
            letterSpacing: '10px',
            color: 'rgba(0,255,65,0.035)',
            userSelect: 'none',
            whiteSpace: 'nowrap',
          }}
        >
          HACKQUEST
        </div>

        {/* Live badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(0,255,65,0.08)',
            border: '1px solid rgba(0,255,65,0.22)',
            borderRadius: '20px',
            padding: '6px 18px',
            marginBottom: '28px',
          }}
        >
          <div
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: '#00FF41',
              flexShrink: 0,
              animation: 'pulseDot 1.5s ease-in-out infinite',
            }}
          />
          <span
            style={{
              fontFamily: 'Share Tech Mono, monospace',
              fontSize: '11px',
              letterSpacing: '3px',
              color: '#00FF41',
            }}
          >
            LIVE EVENT · 14 HOURS REMAINING
          </span>
        </div>

        {/* Hero headline */}
        <h1
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: 'clamp(44px, 6.5vw, 96px)',
            fontWeight: 900,
            letterSpacing: '-2px',
            marginBottom: '18px',
            lineHeight: 1.05,
          }}
        >
          <span style={{ color: '#FFFFFF' }}>hack</span>
          <span
            style={{
              color: '#00FF41',
              textShadow: '0 0 40px rgba(0,255,65,0.5), 0 0 80px rgba(0,255,65,0.2)',
            }}
          >
            quest
          </span>
        </h1>

        {/* Subheadline */}
        <p
          style={{
            fontFamily: 'Outfit, sans-serif',
            fontSize: '15px',
            letterSpacing: '0.5px',
            color: '#4A6A4A',
            maxWidth: '500px',
            margin: '0 auto 36px',
            lineHeight: 1.65,
          }}
        >
          Turn your code into conquest. The hackathon meta-game on Solana.
        </p>

        {/* CTA row */}
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginBottom: '52px', flexWrap: 'wrap' }}>
          <button
            className="hq-cta-primary"
            style={{
              background: '#00FF41',
              border: 'none',
              borderRadius: '30px',
              padding: '14px 32px',
              color: '#050A05',
              fontFamily: 'Outfit, sans-serif',
              fontSize: '15px',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'box-shadow 0.3s',
            }}
          >
            ⚡ Enter the Quest
          </button>
          <button
            style={{
              background: 'transparent',
              border: '1px solid rgba(0,255,65,0.2)',
              borderRadius: '30px',
              padding: '14px 32px',
              color: '#E8F5E8',
              fontFamily: 'Outfit, sans-serif',
              fontSize: '15px',
              fontWeight: 400,
              cursor: 'pointer',
              transition: 'border-color 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(0,255,65,0.5)')}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(0,255,65,0.2)')}
          >
            View Leaderboard
          </button>
        </div>

        {/* Feature cards */}
        <div
          style={{
            display: 'flex',
            gap: '12px',
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginBottom: '52px',
            maxWidth: '900px',
          }}
        >
          {featureCards.map((card, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                background: 'rgba(0,255,65,0.04)',
                border: '1px solid rgba(0,255,65,0.12)',
                borderRadius: '12px',
                padding: '12px 20px',
                transition: 'border-color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(0,255,65,0.3)')}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(0,255,65,0.12)')}
            >
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: card.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '16px',
                  flexShrink: 0,
                }}
              >
                {card.icon}
              </div>
              <div>
                <div
                  style={{
                    fontFamily: 'Outfit, sans-serif',
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#E8F5E8',
                  }}
                >
                  {card.label}
                </div>
                <div
                  style={{
                    fontFamily: 'Outfit, sans-serif',
                    fontSize: '11px',
                    color: '#4A6A4A',
                  }}
                >
                  {card.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats bar */}
      <div
        style={{
          width: '100%',
          borderTop: '1px solid rgba(0,255,65,0.12)',
          borderBottom: '1px solid rgba(0,255,65,0.12)',
          display: 'flex',
          justifyContent: 'center',
          gap: '0',
          position: 'relative',
          zIndex: 1,
          flexWrap: 'wrap',
        }}
      >
        {stats.map((stat, i) => (
          <div
            key={i}
            style={{
              textAlign: 'center',
              padding: '24px 48px',
              borderRight: i < stats.length - 1 ? '1px solid rgba(0,255,65,0.08)' : 'none',
            }}
          >
            <div
              style={{
                fontFamily: 'Orbitron, sans-serif',
                fontSize: '28px',
                fontWeight: 700,
                color: '#00FF41',
                lineHeight: 1,
                marginBottom: '6px',
              }}
            >
              {stat.num}
            </div>
            <div
              style={{
                fontFamily: 'Share Tech Mono, monospace',
                fontSize: '11px',
                letterSpacing: '3px',
                color: '#4A6A4A',
              }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
