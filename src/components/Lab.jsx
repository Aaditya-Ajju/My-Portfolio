import { useState } from 'react'
import { labProjects } from '../data/portfolio'

function Modal({ project, onClose }) {
  if (!project) return null
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 300,
        background: 'rgba(4,4,10,0.88)',
        backdropFilter: 'blur(12px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 24,
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: 'var(--bg3)',
          border: '1px solid var(--b2)',
          borderRadius: 22,
          maxWidth: 540,
          width: '100%',
          padding: '32px',
          boxShadow: '0 40px 100px rgba(0,0,0,0.8)',
          maxHeight: '85vh',
          overflowY: 'auto',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
          <div>
            <div style={{ fontSize: 40, marginBottom: 10 }}>{project.emoji}</div>
            <h3 style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.5px' }}>{project.name}</h3>
            <p style={{ fontSize: 12, fontFamily: 'var(--fm)', color: 'var(--a1)', marginTop: 4 }}>{project.stack}</p>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'var(--s2)', border: '1px solid var(--b1)', borderRadius: 8, padding: '6px 14px', color: 'var(--tx2)', cursor: 'pointer', fontFamily: 'var(--fn)', fontSize: 13 }}
          >✕</button>
        </div>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
          {project.tech && project.tech.map(t => (
            <span key={t} className="pill">{t}</span>
          ))}
        </div>

        {/* Desc */}
        <p style={{ fontSize: 14, color: 'var(--tx2)', lineHeight: 1.75, marginBottom: 20 }}>{project.desc}</p>

        {/* Tech Stack */}
        {project.stack && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
            {project.stack.split('•').map(s => (
              <span key={s} className="pill" style={{ fontSize: 11, opacity: 0.8 }}>{s.trim()}</span>
            ))}
          </div>
        )}

        {/* Points */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 28 }}>
          {project.highlights && project.highlights.map((pt, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, fontSize: 13, color: 'var(--tx2)', alignItems: 'flex-start' }}>
              <span style={{ color: 'var(--a1)' }}>→</span>{pt}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <a href={project.github} target="_blank" rel="noreferrer" className="btn-ghost btn-sm" style={{ textDecoration: 'none' }}>⌥ GitHub</a>
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" className="btn-ghost btn-sm" style={{ textDecoration: 'none' }}>🌐 Live Demo</a>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Lab() {
  const [active, setActive] = useState(null)
  const [hov, setHov] = useState(null)

  return (
    <section id="lab" className="section-wrap" style={{ paddingTop: 0 }}>
      <p style={{ fontFamily: 'var(--fm)', fontSize: 11, color: 'var(--a1)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 10 }}>
        Project Lab
      </p>
      <h2 style={{ fontSize: 'clamp(28px,3vw,44px)', fontWeight: 700, letterSpacing: '-1.5px', marginBottom: 14 }}>
        More <span style={{ color: 'var(--a2)' }}>Experiments</span>
      </h2>
      <p style={{ fontSize: 15, color: 'var(--tx2)', maxWidth: 440, marginBottom: 48, lineHeight: 1.7 }}>
        Side projects, explorations, and ideas built for learning and fun.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 14 }}>
        {labProjects.map((p, i) => (
          <div
            key={i}
            onClick={() => setActive(p)}
            onMouseEnter={() => setHov(i)}
            onMouseLeave={() => setHov(null)}
            style={{
              background: hov === i ? 'var(--s2)' : 'var(--s1)',
              border: `1px solid ${hov === i ? 'var(--b2)' : 'var(--b1)'}`,
              borderRadius: 16,
              padding: '22px',
              cursor: 'pointer',
              transition: 'all 0.25s',
              transform: hov === i ? 'translateY(-3px)' : 'translateY(0)',
            }}
          >
            <div style={{ fontSize: 26, marginBottom: 12 }}>{p.emoji}</div>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 5, letterSpacing: '-0.3px' }}>{p.name}</div>
            <div style={{ fontSize: 11, color: 'var(--tx2)', fontFamily: 'var(--fm)' }}>{p.stack}</div>
            <div style={{ marginTop: 14, fontSize: 11, color: 'var(--a1)', fontFamily: 'var(--fm)' }}>Click to view →</div>
          </div>
        ))}
      </div>

      {active && <Modal project={active} onClose={() => setActive(null)} />}
    </section>
  )
}
