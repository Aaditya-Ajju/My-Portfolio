import { personal } from '../data/portfolio'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer style={{
      borderTop: '1px solid var(--b1)',
      padding: '40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 16,
      maxWidth: 1160,
      margin: '0 auto',
    }}>
      <div style={{ fontFamily: 'var(--fm)', fontSize: 13, color: 'var(--tx2)' }}>
        © {year} <span style={{ color: 'var(--a1)' }}>{personal.name}</span> · Built to get hired.
      </div>
      <div style={{ display: 'flex', gap: 20 }}>
        {[
          { label: 'GitHub', href: personal.github },
          { label: 'LinkedIn', href: personal.linkedin },
          { label: 'Email', href: `mailto:${personal.email}` },
        ].map(l => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            style={{ fontSize: 12, fontFamily: 'var(--fm)', color: 'var(--tx2)', textDecoration: 'none', transition: 'color 0.2s' }}
            onMouseEnter={e => e.target.style.color = 'var(--a1)'}
            onMouseLeave={e => e.target.style.color = 'var(--tx2)'}
          >{l.label}</a>
        ))}
      </div>
    </footer>
  )
}
