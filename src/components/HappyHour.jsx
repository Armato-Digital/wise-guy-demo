/* ─────────────────────────────────────────────
   Happy Hour Section
   Copy is intentionally general — verify exact
   deals/pricing with restaurant before publishing.
   Menu link: update to confirmed happy hour menu URL.
   ───────────────────────────────────────────── */

const perks = [
  { icon: '🍕', label: 'Pizza Deals' },
  { icon: '🍸', label: 'Cocktail Specials' },
  { icon: '🍺', label: 'Beer & Wine' },
  { icon: '🫒', label: 'Shareable Bites' },
]

export default function HappyHour() {
  return (
    <section
      id="happy-hour"
      aria-labelledby="happyhour-heading"
      style={{
        position: 'relative',
        overflow: 'hidden',
        padding: '6rem 1.5rem',
      }}
    >
      {/* Background */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, #1a0008 0%, #1a0a05 50%, #0d1a00 100%)',
          zIndex: 0,
        }}
      />
      {/* Glow accents */}
      <div aria-hidden="true" style={{
        position: 'absolute',
        top: '-100px',
        left: '-100px',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(200,16,46,0.12) 0%, transparent 70%)',
        filter: 'blur(60px)',
        zIndex: 0,
      }} />
      <div aria-hidden="true" style={{
        position: 'absolute',
        bottom: '-80px',
        right: '-80px',
        width: '350px',
        height: '350px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(212,168,67,0.08) 0%, transparent 70%)',
        filter: 'blur(50px)',
        zIndex: 0,
      }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center' }}>

          {/* Left: copy */}
          <div style={{ flex: '1 1 320px' }}>
            <p style={{ color: '#c8102e', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.75rem', marginTop: 0 }}>
              Weekdays · Monday–Friday
            </p>
            <h2
              id="happyhour-heading"
              style={{
                fontFamily: 'Playfair Display, Georgia, serif',
                fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                fontWeight: 900,
                color: '#f5f0e8',
                lineHeight: 1.1,
                margin: '0 0 1.25rem',
              }}
            >
              Happy Hour is <span style={{ color: '#d4a843', fontStyle: 'italic' }}>Actually Happy</span> Here.
            </h2>
            <p style={{ color: '#8a7a6a', fontSize: '1rem', lineHeight: 1.7, marginBottom: '2rem', marginTop: 0 }}>
              Weekday happy hour with pizza, cocktails, beer, and shareable bites at prices that make a Tuesday feel like a Friday.
              The Crossroads' best after-work stop.
            </p>
            <p style={{ color: '#6a5a4a', fontSize: '0.8rem', fontStyle: 'italic', marginBottom: '2rem', marginTop: 0 }}>
              * Exact pricing and hours subject to change — confirm with restaurant before publishing.
            </p>

            {/* Perks grid */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '2.5rem' }}>
              {perks.map(p => (
                <div
                  key={p.label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    background: 'rgba(200,16,46,0.1)',
                    border: '1px solid rgba(200,16,46,0.2)',
                    borderRadius: '100px',
                    padding: '0.4rem 0.9rem',
                    fontSize: '0.82rem',
                    color: '#f5f0e8',
                  }}
                >
                  <span aria-hidden="true">{p.icon}</span>
                  {p.label}
                </div>
              ))}
            </div>

            <a
              href="https://www.toasttab.com/the-wise-guy/v3#!/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: '#c8102e',
                color: '#fff',
                padding: '0.9rem 2rem',
                borderRadius: '4px',
                fontWeight: 600,
                fontSize: '0.875rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#a50d25'}
              onMouseLeave={e => e.currentTarget.style.background = '#c8102e'}
            >
              View Happy Hour Menu
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Right: visual callout card */}
          <div style={{ flex: '1 1 280px', maxWidth: '400px' }}>
            <div style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(200,16,46,0.25)',
              borderRadius: '12px',
              padding: '2.5rem',
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}>
              {/* Neon glow top */}
              <div aria-hidden="true" style={{
                position: 'absolute',
                top: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: '120px',
                height: '2px',
                background: 'linear-gradient(90deg, transparent, #c8102e, transparent)',
              }} />

              <div style={{
                fontSize: '3.5rem',
                marginBottom: '1rem',
                lineHeight: 1,
              }} aria-hidden="true">
                🍸
              </div>

              <div style={{
                fontFamily: 'Playfair Display, Georgia, serif',
                fontSize: '1rem',
                color: '#d4a843',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                marginBottom: '1rem',
              }}>
                Happy Hour
              </div>

              <div style={{
                borderTop: '1px solid rgba(245,240,232,0.08)',
                borderBottom: '1px solid rgba(245,240,232,0.08)',
                padding: '1.25rem 0',
                margin: '1rem 0',
              }}>
                <div style={{ color: '#f5f0e8', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Monday – Friday</div>
                <div style={{ color: '#d4a843', fontFamily: 'Playfair Display, serif', fontSize: '1.2rem', fontWeight: 700 }}>4PM – 6PM</div>
                <div style={{ color: '#6a5a4a', fontSize: '0.75rem', marginTop: '0.4rem' }}>confirm with restaurant</div>
              </div>

              <p style={{ color: '#8a7a6a', fontSize: '0.85rem', lineHeight: 1.6, margin: 0 }}>
                Pizza. Martinis. The Crossroads.<br />Best decision you'll make all week.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
