/* ─────────────────────────────────────────────
   Hero Section
   Photo area: replace gradient with a full-bleed restaurant photo/video.
   Recommended: dark, moody interior or pizza/cocktail shot.
   ───────────────────────────────────────────── */

export default function Hero() {
  return (
    <section
      id="top"
      aria-label="Welcome to The Wise Guy"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        overflow: 'hidden',
      }}
    >
      {/* ── PHOTO PLACEHOLDER ── Replace this div with <img> or <video> tag ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(160deg, #1a0a05 0%, #2d0f0f 30%, #1a1005 60%, #0d0a08 100%)',
          zIndex: 0,
        }}
      >
        {/* Texture overlay for visual depth */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            radial-gradient(ellipse at 20% 50%, rgba(200,16,46,0.12) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 20%, rgba(212,168,67,0.08) 0%, transparent 50%)
          `,
        }} />

        {/* "Neon glow" accent */}
        <div style={{
          position: 'absolute',
          top: '15%',
          right: '8%',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(200,16,46,0.18) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }} />

        {/* Replace-with-photo label */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          border: '1px dashed rgba(212,168,67,0.35)',
          borderRadius: '8px',
          padding: '2rem 3rem',
          textAlign: 'center',
          color: 'rgba(212,168,67,0.5)',
          fontSize: '0.75rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          maxWidth: '320px',
          lineHeight: 1.8,
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.75rem', opacity: 0.4 }}>📷</div>
          Replace with approved<br />
          restaurant photo or video
          <div style={{ marginTop: '0.5rem', opacity: 0.6 }}>Full-bleed hero image</div>
        </div>
      </div>

      {/* Dark gradient fade at bottom so text reads cleanly */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '75%',
        background: 'linear-gradient(to top, #0d0a08 0%, rgba(13,10,8,0.85) 40%, transparent 100%)',
        zIndex: 1,
      }} aria-hidden="true" />

      {/* Hero content */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 1.5rem 5rem',
        width: '100%',
      }}>
        {/* Location badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: 'rgba(200,16,46,0.15)',
          border: '1px solid rgba(200,16,46,0.3)',
          borderRadius: '100px',
          padding: '0.35rem 1rem',
          marginBottom: '1.5rem',
          color: '#d4a843',
          fontSize: '0.75rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
        }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#c8102e', display: 'inline-block' }} />
          1924 Main St · Kansas City, MO · Crossroads
        </div>

        {/* Headline */}
        <h1 style={{
          fontFamily: 'Playfair Display, Georgia, serif',
          fontSize: 'clamp(2.2rem, 6vw, 4.5rem)',
          fontWeight: 900,
          lineHeight: 1.08,
          color: '#f5f0e8',
          margin: '0 0 1.25rem',
          maxWidth: '700px',
          letterSpacing: '-0.02em',
        }}>
          Pizza, Cocktails &amp;<br />
          <span style={{ color: '#d4a843', fontStyle: 'italic' }}>Old-School Italian</span><br />
          Energy in the Crossroads
        </h1>

        {/* Subheadline */}
        <p style={{
          fontSize: 'clamp(1rem, 2vw, 1.2rem)',
          color: '#c8b89a',
          maxWidth: '520px',
          marginBottom: '2.5rem',
          lineHeight: 1.6,
          fontWeight: 300,
        }}>
          Classic Italian-American comfort food, sharp cocktails, happy hour, private events, and carryout from 1924 Main Street.
        </p>

        {/* CTA buttons */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.875rem' }}>
          <a
            href="https://resy.com/cities/kan/venues/the-wise-guy"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: '#c8102e',
              color: '#fff',
              padding: '0.9rem 1.75rem',
              borderRadius: '4px',
              fontWeight: 600,
              fontSize: '0.9rem',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              transition: 'background 0.2s, transform 0.15s',
              display: 'inline-block',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#a50d25'; e.currentTarget.style.transform = 'translateY(-1px)' }}
            onMouseLeave={e => { e.currentTarget.style.background = '#c8102e'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            Reserve a Table
          </a>
          <a
            href="#experience"
            style={{
              background: 'rgba(245,240,232,0.08)',
              color: '#f5f0e8',
              border: '1px solid rgba(245,240,232,0.3)',
              padding: '0.9rem 1.75rem',
              borderRadius: '4px',
              fontWeight: 500,
              fontSize: '0.9rem',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              transition: 'background 0.2s, border-color 0.2s',
              display: 'inline-block',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(245,240,232,0.14)'; e.currentTarget.style.borderColor = 'rgba(245,240,232,0.5)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(245,240,232,0.08)'; e.currentTarget.style.borderColor = 'rgba(245,240,232,0.3)' }}
          >
            View Menu
          </a>
          <a
            href="https://www.toasttab.com/the-wise-guy/v3"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: 'rgba(212,168,67,0.1)',
              color: '#d4a843',
              border: '1px solid rgba(212,168,67,0.35)',
              padding: '0.9rem 1.75rem',
              borderRadius: '4px',
              fontWeight: 500,
              fontSize: '0.9rem',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              transition: 'background 0.2s',
              display: 'inline-block',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(212,168,67,0.2)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(212,168,67,0.1)'}
          >
            Order Carryout
          </a>
        </div>

        {/* Dinner/drinks tag strip */}
        <div style={{
          marginTop: '3rem',
          display: 'flex',
          gap: '1.5rem',
          flexWrap: 'wrap',
          borderTop: '1px solid rgba(245,240,232,0.1)',
          paddingTop: '1.5rem',
        }}>
          {['Dinner', 'Craft Cocktails', 'Happy Hour', 'Private Events', 'Carryout'].map(tag => (
            <span key={tag} style={{ fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(245,240,232,0.45)' }}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute',
        bottom: '1.5rem',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 2,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.5rem',
        color: 'rgba(245,240,232,0.3)',
        fontSize: '0.65rem',
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        animation: 'bounce 2s infinite',
      }} aria-hidden="true">
        <span>Scroll</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(6px); }
        }
      `}</style>
    </section>
  )
}
