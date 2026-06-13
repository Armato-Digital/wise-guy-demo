const navLinks = [
  { label: 'Menus', href: 'https://www.toasttab.com/the-wise-guy/v3#!/', external: true },
  { label: 'Reservations', href: 'https://resy.com/cities/kan/venues/the-wise-guy', external: true },
  { label: 'Carryout', href: 'https://www.toasttab.com/the-wise-guy/v3', external: true },
  { label: 'Happy Hour', href: '#happy-hour', external: false },
  { label: 'Private Events', href: '#private-events', external: false },
  { label: 'Location & Hours', href: '#location', external: false },
]

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      style={{
        background: '#0a0807',
        borderTop: '1px solid rgba(212,168,67,0.15)',
        padding: '4rem 1.5rem 2.5rem',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', marginBottom: '3rem' }}>
          {/* Brand */}
          <div style={{ flex: '1 1 220px', maxWidth: '300px' }}>
            <div style={{ marginBottom: '1rem' }}>
              <span style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '1.4rem', fontWeight: 700, color: '#f5f0e8', display: 'block' }}>
                The Wise Guy
              </span>
              <span style={{ fontSize: '0.65rem', letterSpacing: '0.2em', color: '#d4a843', textTransform: 'uppercase' }}>
                Kansas City
              </span>
            </div>
            <p style={{ color: '#6a5a4a', fontSize: '0.875rem', lineHeight: 1.65, margin: '0 0 1.5rem' }}>
              Pizza, cocktails & old-school Italian energy in Kansas City's Crossroads Arts District.
            </p>
            <p style={{ color: '#4a3a2a', fontSize: '0.8rem', margin: '0 0 0.5rem' }}>
              1924 Main Street<br />
              Kansas City, MO 64108
            </p>
            <a
              href="mailto:info@thewiseguykc.com"
              style={{ color: '#6a5a4a', fontSize: '0.8rem', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#c8b89a'}
              onMouseLeave={e => e.currentTarget.style.color = '#6a5a4a'}
            >
              info@thewiseguykc.com
            </a>
          </div>

          {/* Links */}
          <nav aria-label="Footer navigation" style={{ flex: '1 1 160px' }}>
            <h3 style={{ color: '#d4a843', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', margin: '0 0 1.25rem', fontWeight: 600 }}>
              Quick Links
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {navLinks.map(l => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.external ? '_blank' : undefined}
                    rel={l.external ? 'noopener noreferrer' : undefined}
                    style={{ color: '#8a7a6a', fontSize: '0.9rem', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#f5f0e8'}
                    onMouseLeave={e => e.currentTarget.style.color = '#8a7a6a'}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social & Reserve */}
          <div style={{ flex: '1 1 180px' }}>
            <h3 style={{ color: '#d4a843', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', margin: '0 0 1.25rem', fontWeight: 600 }}>
              Connect
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              <a
                href="https://www.instagram.com/thewiseguykc/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  color: '#8a7a6a',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = '#f5f0e8'}
                onMouseLeave={e => e.currentTarget.style.color = '#8a7a6a'}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                </svg>
                @thewiseguykc
              </a>
              <a
                href="https://resy.com/cities/kan/venues/the-wise-guy"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  background: '#c8102e',
                  color: '#fff',
                  padding: '0.65rem 1.25rem',
                  borderRadius: '4px',
                  fontWeight: 600,
                  fontSize: '0.8rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  transition: 'background 0.2s',
                  alignSelf: 'flex-start',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#a50d25'}
                onMouseLeave={e => e.currentTarget.style.background = '#c8102e'}
              >
                Reserve a Table
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(245,240,232,0.06)',
          paddingTop: '1.5rem',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.75rem',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <p style={{ color: '#5a4a3a', fontSize: '0.75rem', margin: 0 }}>
            © {new Date().getFullYear()} The Wise Guy · Kansas City, MO
          </p>
          {/* Disclaimer – required; do not remove from demo site */}
          <p style={{
            color: '#7a6a5a',
            fontSize: '0.75rem',
            margin: 0,
            fontStyle: 'italic',
            textAlign: 'right',
          }}>
            Unofficial redesign concept for demonstration purposes only. Not affiliated with The Wise Guy restaurant.
          </p>
        </div>

        {/* Prominent demo banner – clearly visible to anyone who finds this URL */}
        <div style={{
          marginTop: '1.5rem',
          padding: '0.75rem 1.25rem',
          background: 'rgba(212,168,67,0.07)',
          border: '1px solid rgba(212,168,67,0.18)',
          borderRadius: '6px',
          textAlign: 'center',
          color: '#8a7a5a',
          fontSize: '0.75rem',
          letterSpacing: '0.04em',
          lineHeight: 1.6,
        }}>
          ⚠️ <strong style={{ color: '#a89050' }}>Demo site — not the official restaurant website.</strong>{' '}
          This is an unofficial speculative redesign concept. For the real restaurant, visit{' '}
          <a
            href="https://www.thewiseguykc.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#a89050', textDecoration: 'underline' }}
          >
            thewiseguykc.com
          </a>.
        </div>
      </div>
    </footer>
  )
}
