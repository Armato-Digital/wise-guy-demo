/* ─────────────────────────────────────────────
   Instagram / Social Proof Section
   No Instagram embeds or scraped assets.
   Placeholder cards = replace with approved photos/videos.
   ───────────────────────────────────────────── */

const placeholders = [
  {
    label: 'Food Photo',
    icon: '🍕',
    description: 'Replace with approved pizza or food photo',
    gradient: 'linear-gradient(135deg, #2d0f0f 0%, #1a0a05 100%)',
  },
  {
    label: 'Cocktail Video',
    icon: '🍸',
    description: 'Replace with approved cocktail photo or short video',
    gradient: 'linear-gradient(135deg, #0d1520 0%, #0a0d0a 100%)',
  },
  {
    label: 'Event Moment',
    icon: '🥂',
    description: 'Replace with approved private event or ambiance photo',
    gradient: 'linear-gradient(135deg, #1a1005 0%, #0d0a08 100%)',
  },
]

export default function InstagramSection() {
  return (
    <section
      id="social"
      aria-labelledby="social-heading"
      style={{
        padding: '6rem 1.5rem',
        background: '#0d0a08',
        borderTop: '1px solid rgba(245,240,232,0.06)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <p style={{ color: '#d4a843', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.75rem', marginTop: 0 }}>
            Visual Identity
          </p>
          <h2
            id="social-heading"
            style={{
              fontFamily: 'Playfair Display, Georgia, serif',
              fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
              fontWeight: 900,
              color: '#f5f0e8',
              margin: '0 0 1.25rem',
              lineHeight: 1.15,
            }}
          >
            Looks Better on Instagram?<br />
            <span style={{ color: '#d4a843', fontStyle: 'italic' }}>Your Website Should Too.</span>
          </h2>
          <p style={{ color: '#8a7a6a', maxWidth: '560px', margin: '0 auto', fontSize: '1rem', lineHeight: 1.65 }}>
            The restaurant already has strong visual content on social. A refreshed website brings that same energy to first-time visitors — before they ever see your Instagram.
          </p>
        </div>

        {/* Photo placeholder grid */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', marginBottom: '3rem' }}>
          {placeholders.map((p, i) => (
            <div
              key={p.label}
              role="img"
              aria-label={p.description}
              style={{
                flex: '1 1 220px',
                aspectRatio: '1 / 1',
                background: p.gradient,
                borderRadius: '8px',
                border: '1px solid rgba(245,240,232,0.07)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
                position: 'relative',
                overflow: 'hidden',
                transition: 'transform 0.2s',
                cursor: 'default',
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              {/* Subtle grid lines for texture */}
              <div aria-hidden="true" style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'linear-gradient(rgba(245,240,232,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(245,240,232,0.03) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }} />

              <span style={{ fontSize: '2rem', position: 'relative' }} aria-hidden="true">{p.icon}</span>
              <div style={{
                position: 'relative',
                textAlign: 'center',
                padding: '0 1rem',
              }}>
                <div style={{ color: 'rgba(245,240,232,0.6)', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                  {p.label}
                </div>
                <div style={{ color: 'rgba(245,240,232,0.3)', fontSize: '0.65rem', letterSpacing: '0.06em', lineHeight: 1.5 }}>
                  {p.description}
                </div>
              </div>

              {/* Instagram-style corner icon */}
              {i === 1 && (
                <div aria-hidden="true" style={{
                  position: 'absolute',
                  top: '0.75rem',
                  right: '0.75rem',
                  background: 'rgba(0,0,0,0.4)',
                  borderRadius: '4px',
                  padding: '3px 6px',
                  fontSize: '0.65rem',
                  color: 'rgba(255,255,255,0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '3px',
                }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Video
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Sales pitch box */}
        <div style={{
          background: 'rgba(212,168,67,0.06)',
          border: '1px solid rgba(212,168,67,0.2)',
          borderRadius: '10px',
          padding: '2rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '1.5rem',
          justifyContent: 'space-between',
          marginBottom: '2.5rem',
        }}>
          <p style={{ color: '#c8b89a', fontSize: '0.95rem', lineHeight: 1.65, margin: 0, maxWidth: '560px' }}>
            <strong style={{ color: '#f5f0e8', display: 'block', marginBottom: '0.4rem', fontFamily: 'Playfair Display, serif', fontSize: '1.1rem' }}>
              The visual content is already there.
            </strong>
            The restaurant already has strong food, cocktail, and ambiance photography on social media. This redesign is designed to showcase it front and center — so every first-time website visitor gets the full picture.
          </p>
          <a
            href="https://www.instagram.com/thewiseguykc/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              background: 'linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)',
              color: '#fff',
              padding: '0.9rem 1.75rem',
              borderRadius: '4px',
              fontWeight: 600,
              fontSize: '0.85rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
            </svg>
            Follow on Instagram
          </a>
        </div>
      </div>
    </section>
  )
}
