/* ─────────────────────────────────────────────
   Location & Hours Section
   Hours sourced from thewiseguykc.com — verify
   before publishing as they may change.
   ───────────────────────────────────────────── */

const hours = [
  { days: 'Monday – Thursday', hours: '4:00 PM – 11:00 PM', food: 'Food until 10:00 PM' },
  { days: 'Friday – Saturday', hours: '11:00 AM – Midnight', food: 'Food until 11:00 PM' },
  { days: 'Sunday', hours: '11:00 AM – 10:00 PM', food: 'Food until 9:00 PM' },
]

export default function LocationHours() {
  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      style={{
        padding: '6rem 1.5rem',
        background: '#110e0b',
        borderTop: '1px solid rgba(245,240,232,0.06)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{ color: '#d4a843', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.75rem', marginTop: 0 }}>
            Find Us
          </p>
          <h2
            id="location-heading"
            style={{
              fontFamily: 'Playfair Display, Georgia, serif',
              fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
              fontWeight: 900,
              color: '#f5f0e8',
              margin: 0,
            }}
          >
            Come See Us in the Crossroads
          </h2>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem' }}>

          {/* Address card */}
          <div style={{ flex: '1 1 280px' }}>
            <div style={{
              background: '#1a1410',
              border: '1px solid rgba(245,240,232,0.07)',
              borderRadius: '12px',
              padding: '2.5rem',
              height: '100%',
            }}>
              <div style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
                  <span aria-hidden="true" style={{ fontSize: '1.25rem' }}>📍</span>
                  <span style={{ color: '#d4a843', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 600 }}>
                    Address
                  </span>
                </div>
                <address style={{
                  fontStyle: 'normal',
                  color: '#f5f0e8',
                  lineHeight: 1.7,
                  fontSize: '1.05rem',
                }}>
                  <strong style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.2rem', display: 'block', marginBottom: '0.25rem' }}>
                    The Wise Guy
                  </strong>
                  1924 Main Street<br />
                  Kansas City, MO 64108
                </address>
              </div>

              <div style={{ borderTop: '1px solid rgba(245,240,232,0.08)', paddingTop: '1.5rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                  <span aria-hidden="true" style={{ fontSize: '1.1rem' }}>✉️</span>
                  <span style={{ color: '#d4a843', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Contact</span>
                </div>
                <a
                  href="mailto:info@thewiseguykc.com"
                  style={{ color: '#c8b89a', textDecoration: 'none', fontSize: '0.95rem', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#f5f0e8'}
                  onMouseLeave={e => e.currentTarget.style.color = '#c8b89a'}
                >
                  info@thewiseguykc.com
                </a>
              </div>

              <a
                href="https://maps.google.com/?q=1924+Main+Street+Kansas+City+MO+64108"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  background: '#c8102e',
                  color: '#fff',
                  padding: '0.85rem 1.5rem',
                  borderRadius: '4px',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  transition: 'background 0.2s',
                  width: '100%',
                  justifyContent: 'center',
                  boxSizing: 'border-box',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#a50d25'}
                onMouseLeave={e => e.currentTarget.style.background = '#c8102e'}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Get Directions
              </a>
            </div>
          </div>

          {/* Hours */}
          <div style={{ flex: '2 1 320px' }}>
            <div style={{
              background: '#1a1410',
              border: '1px solid rgba(245,240,232,0.07)',
              borderRadius: '12px',
              padding: '2.5rem',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '2rem' }}>
                <span aria-hidden="true" style={{ fontSize: '1.25rem' }}>🕐</span>
                <span style={{ color: '#d4a843', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 600 }}>
                  Hours of Operation
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                {hours.map((h, i) => (
                  <div
                    key={h.days}
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: '0.5rem',
                      padding: '1.25rem 0',
                      borderBottom: i < hours.length - 1 ? '1px solid rgba(245,240,232,0.06)' : 'none',
                    }}
                  >
                    <div>
                      <div style={{ color: '#f5f0e8', fontWeight: 500, fontSize: '0.95rem', marginBottom: '0.25rem' }}>
                        {h.days}
                      </div>
                      <div style={{ color: '#6a5a4a', fontSize: '0.78rem', letterSpacing: '0.05em' }}>
                        {h.food}
                      </div>
                    </div>
                    <div style={{
                      color: '#d4a843',
                      fontFamily: 'Playfair Display, serif',
                      fontSize: '1rem',
                      fontWeight: 700,
                      textAlign: 'right',
                    }}>
                      {h.hours}
                    </div>
                  </div>
                ))}
              </div>

              <p style={{
                color: '#4a3a2a',
                fontSize: '0.75rem',
                marginTop: '1.5rem',
                marginBottom: 0,
                fontStyle: 'italic',
                lineHeight: 1.6,
              }}>
                * Hours sourced from thewiseguykc.com — verify before publishing as they may change seasonally.
              </p>
            </div>

            {/* Map placeholder */}
            {/* ── Replace this with an embedded Google Map iframe or Mapbox widget ── */}
            <div
              role="img"
              aria-label="Map placeholder — replace with embedded Google Map showing 1924 Main Street, Kansas City, MO"
              style={{
                marginTop: '1.25rem',
                background: '#1a1410',
                border: '1px dashed rgba(212,168,67,0.2)',
                borderRadius: '12px',
                height: '180px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                gap: '0.5rem',
                color: 'rgba(212,168,67,0.4)',
                fontSize: '0.7rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              <span style={{ fontSize: '1.75rem' }} aria-hidden="true">🗺️</span>
              Replace with embedded Google Map
              <span style={{ opacity: 0.6 }}>1924 Main St, Kansas City, MO</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
