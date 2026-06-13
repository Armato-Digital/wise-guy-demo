/* ─────────────────────────────────────────────
   Experience Section – three feature cards
   Each "photo" area = replace with approved restaurant image.
   Recommended sizes: 600×400px, dark/moody treatment.
   ───────────────────────────────────────────── */

const features = [
  {
    label: 'The Food',
    title: 'Pizza & Italian Classics',
    body: 'Wood-fired pies, red-sauce pastas, antipasti, and shared plates made for lingering. Classic Italian-American done right.',
    menuLink: 'https://www.toasttab.com/the-wise-guy/v3#!/',
    menuLabel: 'View Food Menu',
    gradient: 'linear-gradient(135deg, #2d0f0f 0%, #1a0a05 100%)',
    accentColor: '#c8102e',
    photoNote: 'Pizza / food photo – replace with approved image',
  },
  {
    label: 'The Bar',
    title: 'Cocktails & Martinis',
    body: 'Classic martinis, Italian-inspired craft cocktails, curated wines, and ice-cold beer. The bar is the destination.',
    menuLink: 'https://www.toasttab.com/the-wise-guy/v3#!/',
    menuLabel: 'View Drink Menu',
    gradient: 'linear-gradient(135deg, #0d1520 0%, #0a0d0a 100%)',
    accentColor: '#d4a843',
    photoNote: 'Cocktail / bar photo – replace with approved image',
  },
  {
    label: 'The Vibe',
    title: 'Crossroads Night Out',
    body: 'Warm lighting, red vinyl booths, and the right music. The Crossroads neighborhood\'s favorite late-night destination.',
    menuLink: '#location',
    menuLabel: 'Get Directions',
    gradient: 'linear-gradient(135deg, #1a1005 0%, #0d0a08 100%)',
    accentColor: '#d4a843',
    photoNote: 'Interior / ambiance photo – replace with approved image',
  },
]

function FeatureCard({ label, title, body, menuLink, menuLabel, gradient, accentColor, photoNote }) {
  const isExternal = menuLink.startsWith('http')
  return (
    <article
      style={{
        background: '#1a1410',
        borderRadius: '12px',
        overflow: 'hidden',
        border: '1px solid rgba(245,240,232,0.07)',
        display: 'flex',
        flexDirection: 'column',
        flex: '1 1 280px',
        transition: 'transform 0.25s, box-shadow 0.25s',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-6px)'
        e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.5)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      {/* Photo placeholder */}
      <div
        aria-label={photoNote}
        role="img"
        style={{
          height: '220px',
          background: gradient,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Decorative circle */}
        <div style={{
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          border: `1px dashed ${accentColor}55`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: '0.4rem',
          color: `${accentColor}66`,
          fontSize: '0.65rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          textAlign: 'center',
          lineHeight: 1.5,
          padding: '0.5rem',
        }}>
          <span style={{ fontSize: '1.5rem' }}>📷</span>
          Photo
        </div>
        {/* Subtle label in corner */}
        <div style={{
          position: 'absolute',
          bottom: '0.75rem',
          right: '0.75rem',
          fontSize: '0.6rem',
          color: `${accentColor}55`,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          maxWidth: '160px',
          textAlign: 'right',
          lineHeight: 1.4,
        }}>
          {photoNote}
        </div>
      </div>

      {/* Card body */}
      <div style={{ padding: '1.75rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <span style={{ color: accentColor, fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
          {label}
        </span>
        <h3 style={{
          fontFamily: 'Playfair Display, Georgia, serif',
          fontSize: '1.35rem',
          fontWeight: 700,
          color: '#f5f0e8',
          margin: '0 0 0.75rem',
        }}>
          {title}
        </h3>
        <p style={{ color: '#8a7a6a', fontSize: '0.92rem', lineHeight: 1.65, margin: '0 0 1.5rem', flex: 1 }}>
          {body}
        </p>
        <a
          href={menuLink}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          style={{
            color: accentColor,
            fontSize: '0.8rem',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            textDecoration: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            borderBottom: `1px solid ${accentColor}33`,
            paddingBottom: '2px',
            alignSelf: 'flex-start',
            transition: 'border-color 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = accentColor}
          onMouseLeave={e => e.currentTarget.style.borderColor = `${accentColor}33`}
        >
          {menuLabel}
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </article>
  )
}

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      style={{
        padding: '6rem 1.5rem',
        background: '#0d0a08',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <p style={{ color: '#d4a843', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
            The Experience
          </p>
          <h2
            id="experience-heading"
            style={{
              fontFamily: 'Playfair Display, Georgia, serif',
              fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
              fontWeight: 900,
              color: '#f5f0e8',
              margin: '0 0 1rem',
              lineHeight: 1.15,
            }}
          >
            Everything You Came For
          </h2>
          <p style={{ color: '#8a7a6a', fontSize: '1rem', maxWidth: '480px', margin: '0 auto', lineHeight: 1.65 }}>
            Great food. Better cocktails. A room that makes the whole night feel like a scene.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
          {features.map(f => <FeatureCard key={f.title} {...f} />)}
        </div>

        {/* Full menu CTA */}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <a
            href="https://www.toasttab.com/the-wise-guy/v3#!/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              border: '1px solid rgba(212,168,67,0.35)',
              color: '#d4a843',
              padding: '0.85rem 2rem',
              borderRadius: '4px',
              fontSize: '0.85rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(212,168,67,0.08)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            View Full Menu
          </a>
        </div>
      </div>
    </section>
  )
}
