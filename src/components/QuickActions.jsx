/* ─────────────────────────────────────────────
   Quick Action Bar – four conversion cards
   ───────────────────────────────────────────── */

const actions = [
  {
    icon: '🍽️',
    title: 'Reservations',
    description: 'Book your table online via Resy',
    cta: 'Reserve Now',
    href: 'https://resy.com/cities/kan/venues/the-wise-guy',
    accent: '#c8102e',
    external: true,
  },
  {
    icon: '📋',
    title: 'Menus',
    description: 'Food, drinks & happy hour menus',
    cta: 'View Menus',
    href: '#experience',
    accent: '#d4a843',
    external: false,
  },
  {
    icon: '🍸',
    title: 'Happy Hour',
    description: 'Weekday deals on pizza, drinks & bites',
    cta: 'Happy Hour Details',
    href: '#happy-hour',
    accent: '#d4a843',
    external: false,
  },
  {
    icon: '📦',
    title: 'Order Carryout',
    description: 'Skip the line – order ahead via Toast',
    cta: 'Order Online',
    href: 'https://www.toasttab.com/the-wise-guy/v3',
    accent: '#c8102e',
    external: true,
  },
]

function ActionCard({ icon, title, description, cta, href, accent, external }) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      style={{
        display: 'flex',
        flexDirection: 'column',
        background: '#1a1410',
        border: '1px solid rgba(245,240,232,0.08)',
        borderRadius: '8px',
        padding: '2rem 1.75rem',
        textDecoration: 'none',
        transition: 'transform 0.2s, border-color 0.2s, box-shadow 0.2s',
        cursor: 'pointer',
        flex: '1 1 220px',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px)'
        e.currentTarget.style.borderColor = `${accent}44`
        e.currentTarget.style.boxShadow = `0 8px 30px rgba(0,0,0,0.4), 0 0 0 1px ${accent}22`
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.borderColor = 'rgba(245,240,232,0.08)'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      <span style={{ fontSize: '2rem', marginBottom: '1rem' }} aria-hidden="true">{icon}</span>
      <h3 style={{
        fontFamily: 'Playfair Display, Georgia, serif',
        fontSize: '1.2rem',
        fontWeight: 700,
        color: '#f5f0e8',
        margin: '0 0 0.5rem',
      }}>
        {title}
      </h3>
      <p style={{ color: '#8a7a6a', fontSize: '0.9rem', lineHeight: 1.5, margin: '0 0 1.5rem', flex: 1 }}>
        {description}
      </p>
      <span style={{
        color: accent,
        fontSize: '0.8rem',
        fontWeight: 600,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        display: 'flex',
        alignItems: 'center',
        gap: '0.4rem',
      }}>
        {cta}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </span>
    </a>
  )
}

export default function QuickActions() {
  return (
    <section
      id="quick-actions"
      aria-label="Quick actions"
      style={{
        background: '#110e0b',
        borderTop: '1px solid rgba(212,168,67,0.15)',
        borderBottom: '1px solid rgba(212,168,67,0.15)',
        padding: '4rem 1.5rem',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p style={{ color: '#d4a843', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
            Everything You Need
          </p>
          <h2 style={{
            fontFamily: 'Playfair Display, Georgia, serif',
            fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
            fontWeight: 700,
            color: '#f5f0e8',
            margin: 0,
          }}>
            Make It a Night
          </h2>
        </div>

        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1.25rem',
        }}>
          {actions.map(a => <ActionCard key={a.title} {...a} />)}
        </div>
      </div>
    </section>
  )
}
