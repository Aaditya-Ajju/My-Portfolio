import { personal } from '../data/portfolio'

const contacts = [
  {
    icon: '⌥', label: 'GitHub', sub: 'Aaditya-Ajju',
    href: 'https://github.com/Aaditya-Ajju',
    color: 'rgba(255,255,255,0.08)',
  },
  {
    icon: 'in', label: 'LinkedIn', sub: 'aaditya-raj-klu',
    href: 'https://linkedin.com/in/aaditya-raj-klu',
    color: 'rgba(10,102,194,0.18)',
  },
  {
    icon: '✉', label: 'Email', sub: personal.email,
    href: `mailto:${personal.email}`,
    color: 'rgba(255,107,107,0.12)',
  },
  {
    icon: '☎', label: 'Phone', sub: personal.phone,
    href: `tel:${personal.phone}`,
    color: 'rgba(255,179,71,0.12)',
  },
  {
    icon: '💬', label: 'Contact Form', sub: 'Send Message',
    href: '#contact-form',
    color: 'rgba(124,127,255,0.12)',
  },
  {
    icon: '↓', label: 'Resume', sub: 'Download PDF',
    href: '/Aaditya_Full_Stack_Resume.pdf',
    download: true,
    color: 'rgba(0,229,176,0.12)',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="section-wrap" style={{ paddingTop: 0 }}>
      <p style={{ fontFamily: 'var(--fm)', fontSize: 11, color: 'var(--a1)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 10 }}>
        Contact
      </p>
      <h2 style={{ fontSize: 'clamp(28px,3vw,44px)', fontWeight: 700, letterSpacing: '-1.5px', marginBottom: 14 }}>
        Let's <span style={{ color: 'var(--a2)' }}>Work Together</span>
      </h2>
      <p style={{ fontSize: 15, color: 'var(--tx2)', maxWidth: 480, marginBottom: 50, lineHeight: 1.75 }}>
        I'm actively looking for strong full-stack + AI engineering roles. If you're building something interesting, let's talk.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14, marginBottom: 60 }}>
        {contacts.map((c, i) => (
          <a
            key={i}
            href={c.href}
            target={c.href.startsWith('mailto:') || c.download ? '_self' : '_blank'}
            rel="noreferrer"
            download={c.download || undefined}
            style={{
              display: 'flex', alignItems: 'center', gap: 16,
              padding: '20px 24px',
              background: 'var(--s1)', border: '1px solid var(--b1)',
              borderRadius: 16, textDecoration: 'none', color: 'var(--tx)',
              transition: 'all 0.25s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'var(--s2)'
              e.currentTarget.style.borderColor = 'var(--b2)'
              e.currentTarget.style.transform = 'translateY(-3px)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'var(--s1)'
              e.currentTarget.style.borderColor = 'var(--b1)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: c.color,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, flexShrink: 0,
              fontWeight: 700, fontFamily: 'var(--fm)',
            }}>{c.icon}</div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>{c.label}</div>
              <div style={{ fontSize: 11, color: 'var(--tx2)', fontFamily: 'var(--fm)' }}>{c.sub}</div>
            </div>
          </a>
        ))}
      </div>

      {/* CTA Banner */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(124,127,255,0.1), rgba(0,229,176,0.06))',
        border: '1px solid rgba(124,127,255,0.2)',
        borderRadius: 20, padding: '40px 48px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: 24,
      }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.5px', marginBottom: 8 }}>
            Ready to build something great?
          </div>
          <div style={{ fontSize: 14, color: 'var(--tx2)' }}>
            Drop a message — I typically respond within 24 hours.
          </div>
        </div>
        <a href={`mailto:${personal.email}`} target="_self" className="btn-primary" style={{ textDecoration: 'none', whiteSpace: 'nowrap' }}>
          Send Email ↗
        </a>
      </div>
    </section>
  )
}
