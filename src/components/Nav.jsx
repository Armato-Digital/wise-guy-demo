import { useState, useEffect } from 'react'

const links = [
  { label: 'Menu', href: '#experience' },
  { label: 'Happy Hour', href: '#happy-hour' },
  { label: 'Private Events', href: '#private-events' },
  { label: 'Location', href: '#location' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      role="banner"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: 'background 0.4s ease, backdrop-filter 0.4s ease, box-shadow 0.4s ease',
        background: scrolled ? 'rgba(13,10,8,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        boxShadow: scrolled ? '0 1px 0 rgba(212,168,67,0.15)' : 'none',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>
        {/* Logo */}
        <a
          href="#top"
          aria-label="The Wise Guy – back to top"
          style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', lineHeight: 1 }}
        >
          <span style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '1.35rem', fontWeight: 700, color: '#f5f0e8', letterSpacing: '0.02em' }}>
            The Wise Guy
          </span>
          <span style={{ fontSize: '0.6rem', letterSpacing: '0.2em', color: '#d4a843', textTransform: 'uppercase', marginTop: '2px' }}>
            Kansas City
          </span>
        </a>

        {/* Desktop nav */}
        <nav aria-label="Main navigation" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="hidden-mobile">
          {links.map(l => (
            <a
              key={l.label}
              href={l.href}
              className="nav-link"
              style={{ color: '#c8b89a', fontSize: '0.85rem', letterSpacing: '0.08em', textTransform: 'uppercase', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = '#f5f0e8'}
              onMouseLeave={e => e.target.style.color = '#c8b89a'}
            >
              {l.label}
            </a>
          ))}
          {/* Reserve CTA */}
          <a
            href="https://resy.com/cities/kan/venues/the-wise-guy"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: '#c8102e',
              color: '#fff',
              padding: '0.5rem 1.2rem',
              borderRadius: '3px',
              fontSize: '0.8rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              fontWeight: 600,
              textDecoration: 'none',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.target.style.background = '#a50d25'}
            onMouseLeave={e => e.target.style.background = '#c8102e'}
          >
            Reserve
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', color: '#f5f0e8' }}
          className="show-mobile"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="7" x2="21" y2="7" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="17" x2="21" y2="17" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          style={{
            background: 'rgba(13,10,8,0.98)',
            borderTop: '1px solid rgba(212,168,67,0.2)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
          }}
        >
          {links.map(l => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{ color: '#f5f0e8', fontSize: '1.1rem', textDecoration: 'none', fontFamily: 'Playfair Display, Georgia, serif' }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://resy.com/cities/kan/venues/the-wise-guy"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            style={{
              background: '#c8102e',
              color: '#fff',
              padding: '0.85rem 1.5rem',
              borderRadius: '3px',
              textAlign: 'center',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              fontSize: '0.85rem',
              textDecoration: 'none',
            }}
          >
            Reserve a Table
          </a>
        </nav>
      )}

      <style>{`
        @media (min-width: 768px) {
          .hidden-mobile { display: flex !important; }
          .show-mobile { display: none !important; }
        }
        @media (max-width: 767px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
      `}</style>
    </header>
  )
}
