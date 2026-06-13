/* ─────────────────────────────────────────────
   Private Events Section
   CTA links to email — replace with actual inquiry
   form or events page URL if available.
   ───────────────────────────────────────────── */

const eventTypes = [
  { icon: '🎂', label: 'Birthday Parties' },
  { icon: '💼', label: 'Corporate Gatherings' },
  { icon: '💍', label: 'Rehearsal Dinners' },
  { icon: '🍸', label: 'Cocktail Parties' },
  { icon: '🥂', label: 'Private Dining' },
  { icon: '🎉', label: 'Special Celebrations' },
]

const reasons = [
  'Dedicated event space in the heart of the Crossroads',
  'Full food & beverage service from our kitchen and bar',
  'Customizable menus — Italian-American classics & cocktails',
  'Intimate atmosphere that impresses every guest',
]

export default function PrivateEvents() {
  return (
    <section
      id="private-events"
      aria-labelledby="events-heading"
      style={{
        padding: '6rem 1.5rem',
        background: '#110e0b',
        borderTop: '1px solid rgba(212,168,67,0.1)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center' }}>

          {/* Left: photo placeholder */}
          <div style={{ flex: '1 1 300px', maxWidth: '480px' }}>
            {/* ── Replace this block with an approved private dining / event space photo ── */}
            <div
              role="img"
              aria-label="Private event space photo — replace with approved restaurant image"
              style={{
                background: 'linear-gradient(135deg, #1a1005 0%, #251407 50%, #1a0a05 100%)',
                borderRadius: '12px',
                aspectRatio: '4/3',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                gap: '0.75rem',
                border: '1px dashed rgba(212,168,67,0.2)',
                color: 'rgba(212,168,67,0.4)',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div aria-hidden="true" style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'radial-gradient(ellipse at 30% 40%, rgba(212,168,67,0.05) 0%, transparent 60%)',
              }} />
              <span style={{ fontSize: '2.5rem' }} aria-hidden="true">📷</span>
              <span style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', lineHeight: 1.8 }}>
                Replace with approved<br />
                private event / dining photo
              </span>
            </div>

            {/* Stat bar */}
            <div style={{
              display: 'flex',
              gap: '1px',
              marginTop: '1.25rem',
            }}>
              {[
                { num: '1924', label: 'Main Street' },
                { num: 'Full', label: 'Bar Service' },
                { num: 'KC', label: 'Crossroads' },
              ].map(s => (
                <div
                  key={s.label}
                  style={{
                    flex: 1,
                    background: '#1a1410',
                    padding: '1rem',
                    textAlign: 'center',
                    borderRadius: s.label === 'Main Street' ? '6px 0 0 6px' : s.label === 'Crossroads' ? '0 6px 6px 0' : '0',
                  }}
                >
                  <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.1rem', fontWeight: 700, color: '#d4a843' }}>
                    {s.num}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#6a5a4a', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: '2px' }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: copy */}
          <div style={{ flex: '1 1 320px' }}>
            <p style={{ color: '#d4a843', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.75rem', marginTop: 0 }}>
              Private Events
            </p>
            <h2
              id="events-heading"
              style={{
                fontFamily: 'Playfair Display, Georgia, serif',
                fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
                fontWeight: 900,
                color: '#f5f0e8',
                lineHeight: 1.1,
                margin: '0 0 1.25rem',
              }}
            >
              Host the Kind of Private Event{' '}
              <span style={{ color: '#d4a843', fontStyle: 'italic' }}>People Actually Want to Attend.</span>
            </h2>
            <p style={{ color: '#8a7a6a', fontSize: '1rem', lineHeight: 1.7, marginBottom: '2rem', marginTop: 0 }}>
              The Wise Guy's private dining and event spaces bring the same warmth, great food, and sharp cocktails to your occasion — whether it's 10 people or a full venue buyout.
            </p>

            {/* Event types */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '2rem' }}>
              {eventTypes.map(e => (
                <span
                  key={e.label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    background: 'rgba(212,168,67,0.07)',
                    border: '1px solid rgba(212,168,67,0.18)',
                    borderRadius: '6px',
                    padding: '0.4rem 0.8rem',
                    fontSize: '0.82rem',
                    color: '#c8b89a',
                  }}
                >
                  <span aria-hidden="true">{e.icon}</span>
                  {e.label}
                </span>
              ))}
            </div>

            {/* Reasons */}
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {reasons.map(r => (
                <li key={r} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', color: '#8a7a6a', fontSize: '0.92rem', lineHeight: 1.5 }}>
                  <span style={{ color: '#c8102e', marginTop: '2px', flexShrink: 0 }} aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  {r}
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.875rem' }}>
              <a
                href="mailto:info@thewiseguykc.com?subject=Private Event Inquiry"
                style={{
                  background: '#d4a843',
                  color: '#0d0a08',
                  padding: '0.9rem 1.75rem',
                  borderRadius: '4px',
                  fontWeight: 700,
                  fontSize: '0.875rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  transition: 'background 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#b8922e'}
                onMouseLeave={e => e.currentTarget.style.background = '#d4a843'}
              >
                Plan a Private Event
              </a>
              <a
                href="mailto:info@thewiseguykc.com"
                style={{
                  color: '#d4a843',
                  border: '1px solid rgba(212,168,67,0.35)',
                  padding: '0.9rem 1.75rem',
                  borderRadius: '4px',
                  fontWeight: 500,
                  fontSize: '0.875rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  transition: 'background 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(212,168,67,0.08)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
