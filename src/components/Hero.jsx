import { useEffect, useRef, useState } from 'react'
import { personal } from '../data/portfolio'

function ParticleCanvas() {
  const ref = useRef()
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let W, H, pts = [], raf

    const resize = () => {
      W = canvas.width = canvas.offsetWidth
      H = canvas.height = canvas.offsetHeight
      pts = []
      const N = Math.min(90, Math.floor(W * H / 12000))
      for (let i = 0; i < N; i++) {
        pts.push({
          x: Math.random() * W, y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          r: Math.random() * 1.5 + 0.4,
        })
      }
    }

    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i]
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(124,127,255,0.75)'
        ctx.fill()
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j]
          const d = Math.hypot(p.x - q.x, p.y - q.y)
          if (d < 120) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(124,127,255,${0.07 * (1 - d / 120)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }
      raf = requestAnimationFrame(draw)
    }

    resize(); draw()
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])

  return (
    <canvas
      ref={ref}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.5 }}
    />
  )
}

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  // Dispatch event to open chat widget
  const openChat = () => {
    const event = new CustomEvent('openChat')
    window.dispatchEvent(event)
  }

  return (
    <section
      id="hero"
      style={{
        position: 'relative', minHeight: '100vh',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        overflow: 'hidden', padding: '80px 40px 40px',
      }}
    >
      {/* Background orbs */}
      <div className="orb" style={{ width: 600, height: 600, background: 'radial-gradient(circle, rgba(124,127,255,0.35), transparent 70%)', top: -150, left: -150 }} />
      <div className="orb" style={{ width: 450, height: 450, background: 'radial-gradient(circle, rgba(0,229,176,0.25), transparent 70%)', bottom: -100, right: -80 }} />
      <div className="orb" style={{ width: 300, height: 300, background: 'radial-gradient(circle, rgba(255,107,107,0.15), transparent 70%)', top: '40%', right: '20%' }} />

      <ParticleCanvas />

      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: 900, width: '100%' }}>

        {/* Avatar */}
        <div className="animate-fade-up" style={{ marginBottom: 32, display: 'flex', justifyContent: 'center' }}>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <img
              src={personal.avatar}
              alt={personal.name}
              style={{
                width: 450, height: 450, borderRadius: '20px',
                border: '2px solid rgba(124,127,255,0.5)',
                objectFit: 'cover',
                objectPosition: 'center center',
                boxShadow: '0 8px 32px rgba(124,127,255,0.3)',
                maxWidth: '90vw',
                maxHeight: '50vh',
              }}
            />
            {/* Online dot */}
            <div style={{
              position: 'absolute', bottom: 4, right: 4,
              width: 16, height: 16, borderRadius: '50%',
              background: '#00e5b0',
              border: '2px solid var(--bg)',
            }} />
          </div>
        </div>

        {/* Badge */}
        <div className="animate-fade-up delay-100" style={{ marginBottom: 24, display: 'flex', justifyContent: 'center' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'var(--s1)', border: '1px solid var(--b2)',
            borderRadius: 100, padding: '7px 18px',
            fontFamily: 'var(--fm)', fontSize: 12, color: 'var(--a2)',
          }}>
            <div className="animate-pulse-dot" style={{ width: 7, height: 7, background: 'var(--a2)', borderRadius: '50%' }} />
            Open to Full-Time Roles &amp; Freelance
          </div>
        </div>

        {/* Title */}
        <h1 className="animate-fade-up delay-200" style={{
          fontSize: 'clamp(40px, 6.5vw, 76px)',
          fontWeight: 800,
          lineHeight: 1.02,
          letterSpacing: '-2.5px',
          marginBottom: 20,
        }}>
          <span className="glow-text">{personal.name}</span>
          <br />
          <span style={{ color: 'var(--tx2)', fontWeight: 500, fontSize: 'clamp(20px, 3vw, 38px)', letterSpacing: '-1px', display: 'block', marginTop: 8 }}>
            {personal.title}
          </span>
        </h1>

        {/* Tagline */}
        <p className="animate-fade-up delay-300" style={{
          fontSize: 16, color: 'var(--tx2)', lineHeight: 1.75,
          maxWidth: 560, margin: '0 auto 40px',
          fontWeight: 400,
        }}>
          {personal.tagline}
        </p>

        {/* CTA Buttons */}
        <div className="animate-fade-up" style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 28 }}>
          <a href="/Aaditya_Full_Stack_Resume.pdf" download className="btn-primary" style={{ textDecoration: 'none' }}>
            Download Resume ↓
          </a>
          <button onClick={openChat} className="btn-ghost">
            Chat with Me 💬
          </button>
          <a href="https://github.com/Aaditya-Ajju" target="_blank" rel="noreferrer" className="btn-ghost" style={{ textDecoration: 'none' }}>
            GitHub ⌥
          </a>
          <button onClick={() => scrollTo('featured')} className="btn-ghost">
            View Projects ↗
          </button>
        </div>

        {/* Stats */}
        <div className="animate-fade-up delay-500" style={{
          display: 'flex', gap: 0, justifyContent: 'center',
          borderTop: '1px solid var(--b1)', paddingTop: 40,
          flexWrap: 'wrap',
        }}>
          {personal.stats.map((s, i) => (
            <div key={i} style={{
              textAlign: 'center', padding: '0 36px',
              borderRight: i < personal.stats.length - 1 ? '1px solid var(--b1)' : 'none',
            }}>
              <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-1px', color: 'var(--tx)' }}>{s.num}</div>
              <div style={{ fontSize: 11, color: 'var(--tx2)', marginTop: 3, fontFamily: 'var(--fm)', letterSpacing: '0.5px' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <div className="animate-fade-up delay-600" style={{ marginTop: 48, color: 'var(--tx3)', fontSize: 12, fontFamily: 'var(--fm)' }}>
          scroll to explore ↓
        </div>
      </div>
    </section>
  )
}
