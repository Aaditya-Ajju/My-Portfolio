import { useState } from 'react'
import { skills } from '../data/portfolio'

export default function SkillsVisualization() {
  const [hoveredSkill, setHoveredSkill] = useState(null)

  const getProficiencyColor = (proficiency) => {
    if (proficiency >= 90) return 'var(--a1)' // Blue for expert
    if (proficiency >= 80) return 'var(--a2)' // Green for advanced
    if (proficiency >= 70) return 'var(--a3)' // Coral for intermediate
    return 'var(--tx2)' // Gray for beginner
  }

  return (
    <section id="skills" className="section-wrap" style={{ paddingTop: 0 }}>
      <p style={{ fontFamily: 'var(--fm)', fontSize: 11, color: 'var(--a1)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 10 }}>
        Skills
      </p>
      <h2 style={{ fontSize: 'clamp(28px,3vw,44px)', fontWeight: 700, letterSpacing: '-1.5px', marginBottom: 14 }}>
        Technical <span style={{ color: 'var(--a2)' }}>Expertise</span>
      </h2>
      <p style={{ fontSize: 15, color: 'var(--tx2)', maxWidth: 480, marginBottom: 50, lineHeight: 1.75 }}>
        Proficient across the full stack with specialized knowledge in AI/ML integration and modern development tools.
      </p>

      <div style={{ display: 'grid', gap: 40 }}>
        {skills.map((category, catIndex) => (
          <div key={catIndex} style={{
            background: 'var(--s1)', border: '1px solid var(--b1)',
            borderRadius: 20, padding: 30,
            transition: 'all 0.3s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'var(--s2)'
            e.currentTarget.style.borderColor = 'var(--b2)'
            e.currentTarget.style.transform = 'translateY(-2px)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'var(--s1)'
            e.currentTarget.style.borderColor = 'var(--b1)'
            e.currentTarget.style.transform = 'translateY(0)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ fontSize: 18, fontWeight: 600, color: 'var(--tx)' }}>{category.group}</h3>
              <span style={{
                fontSize: 14, color: getProficiencyColor(category.proficiency),
                fontFamily: 'var(--fm)', fontWeight: 600,
              }}>{category.proficiency}%</span>
            </div>

            {/* Proficiency Bar */}
            <div style={{
              width: '100%', height: 8, borderRadius: 4,
              background: 'var(--bg2)', marginBottom: 20,
              overflow: 'hidden',
            }}>
              <div style={{
                width: `${category.proficiency}%`, height: '100%',
                background: getProficiencyColor(category.proficiency),
                borderRadius: 4, transition: 'width 0.5s ease',
              }} />
            </div>

            {/* Skills Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 10 }}>
              {category.items.map((skill, skillIndex) => (
                <div key={skillIndex} style={{
                  padding: '8px 12px', borderRadius: 8,
                  background: 'var(--s2)', border: '1px solid var(--b1)',
                  fontSize: 12, color: 'var(--tx2)', fontFamily: 'var(--fm)',
                  textAlign: 'center', cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => {
                  e.target.style.background = getProficiencyColor(category.proficiency)
                  e.target.style.color = '#fff'
                  e.target.style.borderColor = getProficiencyColor(category.proficiency)
                  setHoveredSkill(skill)
                }}
                onMouseLeave={e => {
                  e.target.style.background = 'var(--s2)'
                  e.target.style.color = 'var(--tx2)'
                  e.target.style.borderColor = 'var(--b1)'
                  setHoveredSkill(null)
                }}>
                  {skill}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Hover Tooltip */}
      {hoveredSkill && (
        <div style={{
          position: 'fixed', bottom: 20, left: 20,
          background: 'var(--bg3)', border: '1px solid var(--b2)',
          borderRadius: 12, padding: '12px 16px',
          fontSize: 13, color: 'var(--tx)', fontFamily: 'var(--fm)',
          zIndex: 1000, maxWidth: 200,
          boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
        }}>
          <div style={{ fontWeight: 600, marginBottom: 4 }}>{hoveredSkill}</div>
          <div style={{ fontSize: 11, color: 'var(--tx2)' }}>
            Used in multiple projects with hands-on experience
          </div>
        </div>
      )}
    </section>
  )
}
