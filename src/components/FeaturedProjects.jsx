import { useState } from 'react'
import { featuredProjects } from '../data/portfolio'

function ProjectVisual({ project }) {
  const colors = {
    '#7c7fff': { bg: 'linear-gradient(135deg,#0c0c22,#16103a)', accent: 'rgba(124,127,255,0.4)' },
    '#00e5b0': { bg: 'linear-gradient(135deg,#060f10,#082820)', accent: 'rgba(0,229,176,0.35)' },
    '#ff6b6b': { bg: 'linear-gradient(135deg,#120808,#201018)', accent: 'rgba(255,107,107,0.35)' },
  }
  const palette = colors[project.color] || colors['#7c7fff']

  return (
    <div style={{
      background: palette.bg,
      borderRadius: 20,
      width: '100%',
      height: '280px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 14,
      overflow: 'hidden',
      position: 'relative',
      border: `1px solid ${palette.accent}`,
      boxShadow: `0 0 40px ${palette.accent}40`,
    }}>
      {/* Animated glow */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(circle at 50% 60%, ${palette.accent}, transparent 70%)`,
        animation: 'pulse 3s ease-in-out infinite',
      }} />
      {/* Grid pattern overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
        opacity: 0.5,
      }} />
      {/* Project screenshot if available */}
      {project.image ? (
        <img src={project.image} alt={project.name} style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'relative', zIndex: 1 }} />
      ) : (
        <>
          <div style={{ fontSize: 48, position: 'relative', zIndex: 1, filter: 'drop-shadow(0 0 20px currentColor)', marginBottom: 6 }}>{project.emoji}</div>
          <div style={{ fontFamily: 'var(--fm)', fontSize: 10, color: project.color, letterSpacing: '2px', zIndex: 1, textShadow: `0 0 20px ${project.color}`, marginBottom: 6 }}>{project.label}</div>
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center', padding: '0 16px', zIndex: 1, maxWidth: '90%' }}>
            {project.tags.slice(0, 2).map(t => (
              <span key={t} style={{
                fontSize: 8, fontFamily: 'var(--fm)',
                background: `rgba(${project.color === '#7c7fff' ? '124,127,255' : project.color === '#00e5b0' ? '0,229,176' : '255,107,107'},0.15)`,
                border: `1px solid ${project.color}66`,
                padding: '2px 8px', borderRadius: 4, color: project.color,
                backdropFilter: 'blur(4px)',
                whiteSpace: 'nowrap',
              }}>{t}</span>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default function FeaturedProjects() {
  const [hovered, setHovered] = useState(null)

  return (
    <section id="featured" className="section-wrap">
      {/* Header */}
      <p style={{ fontFamily: 'var(--fm)', fontSize: 11, color: 'var(--a1)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 10 }}>
        Featured Work
      </p>
      <h2 style={{ fontSize: 'clamp(28px,3vw,44px)', fontWeight: 700, letterSpacing: '-1.5px', marginBottom: 14 }}>
        Selected <span style={{ color: 'var(--a2)' }}>Projects</span>
      </h2>
      <p style={{ fontSize: 15, color: 'var(--tx2)', maxWidth: 480, marginBottom: 60, lineHeight: 1.7 }}>
        Production-grade applications that solve real problems — not just tutorials.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        {featuredProjects.map((p, i) => (
          <div
            key={p.id}
            onMouseEnter={() => setHovered(p.id)}
            onMouseLeave={() => setHovered(null)}
            style={{
              background: 'var(--s1)',
              border: `1px solid ${hovered === p.id ? 'var(--b2)' : 'var(--b1)'}`,
              borderRadius: 24,
              padding: '36px',
              display: 'grid',
              gridTemplateColumns: i % 2 === 0 ? '1.1fr 1fr' : '1fr 1.1fr',
              gap: 40,
              alignItems: 'center',
              transition: 'all 0.35s cubic-bezier(0.22,1,0.36,1)',
              transform: hovered === p.id ? 'translateY(-4px)' : 'translateY(0)',
              boxShadow: hovered === p.id ? '0 24px 60px rgba(0,0,0,0.45)' : 'none',
            }}
          >
            {/* Visual goes first on even, second on odd */}
            {i % 2 !== 0 && (
              <div style={{ order: 2 }}>
                <ProjectVisual project={p} />
              </div>
            )}

            {/* Text content */}
            <div style={{ order: i % 2 !== 0 ? 1 : 'unset' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <span style={{ fontFamily: 'var(--fm)', fontSize: 11, color: 'var(--a1)', letterSpacing: '2px' }}>
                  {p.num}
                </span>
                {p.aiTag && (
                  <span className="pill ai">AI-Powered</span>
                )}
              </div>

              <h3 style={{ fontSize: 'clamp(20px,2vw,26px)', fontWeight: 700, letterSpacing: '-0.5px', marginBottom: 10 }}>
                {p.name}
              </h3>
              <p style={{ fontSize: 14, fontStyle: 'italic', color: p.color, marginBottom: 12, fontFamily: 'var(--fm)' }}>
                {p.tagline}
              </p>
              <p style={{ fontSize: 14, color: 'var(--tx2)', lineHeight: 1.75, marginBottom: 20 }}>
                {p.desc}
              </p>

              {/* Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
                {p.tags && p.tags.map(t => <span key={t} className="pill">{t}</span>)}
              </div>

              {/* Impacts */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginBottom: 28 }}>
                {p.impacts && p.impacts.map((imp, j) => (
                  <div key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 13, color: 'var(--tx2)' }}>
                    <span style={{ color: 'var(--a1)', marginTop: 1, flexShrink: 0 }}>→</span>
                    {imp}
                  </div>
                ))}
              </div>

              {/* Buttons */}
              <div style={{ display: 'flex', gap: 10 }}>
                <a href={p.github} target="_blank" rel="noreferrer" className="btn-ghost btn-sm" style={{ textDecoration: 'none' }}>
                  ⌥ GitHub
                </a>
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" className="btn-primary btn-sm" style={{ textDecoration: 'none' }}>
                    ↗ Live Demo
                  </a>
                )}
              </div>
            </div>

            {/* Visual goes second on even */}
            {i % 2 === 0 && (
              <ProjectVisual project={p} />
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
