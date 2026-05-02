import { useState, useEffect } from 'react'
import { personal } from '../data/portfolio'

export default function Navbar({ onCmdOpen }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const links = [
    { label: 'Work', href: '#featured' },
    { label: 'Lab', href: '#lab' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ]

  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <>
      <nav
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          padding: '16px 40px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          backdropFilter: scrolled ? 'blur(24px)' : 'none',
          background: scrolled ? 'rgba(4,4,10,0.75)' : 'transparent',
          borderBottom: scrolled ? '1px solid var(--b1)' : '1px solid transparent',
          transition: 'all 0.4s',
        }}
      >
        {/* Logo */}
        <div style={{ fontFamily: 'var(--fm)', fontSize: 15, fontWeight: 500, letterSpacing: 1 }}>
          <span style={{ color: 'var(--a1)' }}>AR</span>
          <span style={{ color: 'var(--tx2)', fontSize: 12 }}>.dev</span>
        </div>

        {/* Desktop links */}
        <ul style={{ display: 'flex', gap: 32, listStyle: 'none', fontFamily: 'var(--fm)', fontSize: 12 }}>
          {links.map(l => (
            <li key={l.label}>
              <button
                onClick={() => scrollTo(l.href)}
                style={{ background: 'none', border: 'none', color: 'var(--tx2)', cursor: 'pointer', fontFamily: 'var(--fm)', fontSize: 12, letterSpacing: '0.5px', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = 'var(--tx)'}
                onMouseLeave={e => e.target.style.color = 'var(--tx2)'}
              >{l.label}</button>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          {/* Cmd K hint */}
          <button
            onClick={onCmdOpen}
            style={{ background: 'var(--s1)', border: '1px solid var(--b1)', borderRadius: 8, padding: '6px 12px', fontFamily: 'var(--fm)', fontSize: 11, color: 'var(--tx2)', cursor: 'pointer', display: 'flex', gap: 6, alignItems: 'center' }}
          >
            <span>⌘K</span>
          </button>
          <button
            onClick={() => scrollTo('#contact')}
            className="btn-primary btn-sm"
          >
            Hire Me
          </button>
        </div>
      </nav>
    </>
  )
}
