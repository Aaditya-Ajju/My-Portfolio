import { useState } from 'react'
import { experience, education } from '../data/portfolio'

export default function Timeline() {
  const [activeMilestone, setActiveMilestone] = useState(null)

  // Combine experience and education, sort by date
  const timelineItems = [
    ...experience.map(item => ({ ...item, type: 'experience' })),
    ...education.map(item => ({ ...item, type: 'education' }))
  ].sort((a, b) => {
    // Simple date sorting - you might need to adjust this based on your date format
    const aYear = parseInt(a.period.split('–')[0] || a.period.split(' ')[0])
    const bYear = parseInt(b.period.split('–')[0] || b.period.split(' ')[0])
    return bYear - aYear // Most recent first
  })

  const getTypeIcon = (type) => {
    return type === 'experience' ? '💼' : '🎓'
  }

  const getTypeColor = (type) => {
    return type === 'experience' ? 'var(--a1)' : 'var(--a2)'
  }

  return (
    <section id="timeline" className="section-wrap" style={{ paddingTop: 0 }}>
      <p style={{ fontFamily: 'var(--fm)', fontSize: 11, color: 'var(--a1)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 10 }}>
        Journey
      </p>
      <h2 style={{ fontSize: 'clamp(28px,3vw,44px)', fontWeight: 700, letterSpacing: '-1.5px', marginBottom: 14 }}>
        Career & <span style={{ color: 'var(--a2)' }}>Education</span>
      </h2>
      <p style={{ fontSize: 15, color: 'var(--tx2)', maxWidth: 480, marginBottom: 50, lineHeight: 1.75 }}>
        My professional journey from academic foundation to industry experience, building expertise in full-stack development and AI integration.
      </p>

      {/* Timeline */}
      <div style={{ position: 'relative', paddingLeft: 40 }}>
        {/* Vertical Line */}
        <div style={{
          position: 'absolute', left: 15, top: 0, bottom: 0,
          width: 2, background: 'var(--b1)',
        }} />

        {/* Timeline Items */}
        {timelineItems.map((item, index) => (
          <div key={index} style={{
            position: 'relative', marginBottom: 40,
            opacity: activeMilestone === null || activeMilestone === index ? 1 : 0.3,
            transition: 'opacity 0.3s',
          }}>
            {/* Timeline Dot */}
            <div style={{
              position: 'absolute', left: -30, top: 8,
              width: 32, height: 32, borderRadius: '50%',
              background: getTypeColor(item.type),
              border: '3px solid var(--bg)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 14, cursor: 'pointer',
              transition: 'all 0.3s',
            }}
            onClick={() => setActiveMilestone(activeMilestone === index ? null : index)}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'scale(1.2)'
              e.currentTarget.style.boxShadow = `0 0 20px ${getTypeColor(item.type)}`
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'scale(1)'
              e.currentTarget.style.boxShadow = 'none'
            }}>
              {getTypeIcon(item.type)}
            </div>

            {/* Content Card */}
            <div style={{
              background: 'var(--s1)', border: '1px solid var(--b1)',
              borderRadius: 16, padding: 24,
              marginLeft: 20, cursor: 'pointer',
              transition: 'all 0.3s',
            }}
            onClick={() => setActiveMilestone(activeMilestone === index ? null : index)}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'var(--s2)'
              e.currentTarget.style.borderColor = getTypeColor(item.type)
              e.currentTarget.style.transform = 'translateX(4px)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'var(--s1)'
              e.currentTarget.style.borderColor = 'var(--b1)'
              e.currentTarget.style.transform = 'translateX(0)'
            }}>
              {/* Header */}
              <div style={{ marginBottom: 12 }}>
                <h3 style={{ fontSize: 18, fontWeight: 600, color: 'var(--tx)', marginBottom: 4 }}>
                  {item.type === 'experience' ? item.role : item.degree}
                </h3>
                <div style={{ fontSize: 14, color: getTypeColor(item.type), fontWeight: 500, marginBottom: 8 }}>
                  {item.type === 'experience' ? item.company : item.school}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontSize: 12, color: 'var(--tx2)', fontFamily: 'var(--fm)' }}>
                    {item.period}
                  </div>
                  {item.type === 'experience' && (
                    <div style={{ fontSize: 11, color: 'var(--tx3)', fontFamily: 'var(--fm)' }}>
                      {item.type} • {item.location}
                    </div>
                  )}
                </div>
              </div>

              {/* Expanded Content */}
              {activeMilestone === index && (
                <div style={{
                  marginTop: 16, paddingTop: 16,
                  borderTop: '1px solid var(--b1)',
                  animation: 'fadeIn 0.3s ease',
                }}>
                  {item.type === 'experience' ? (
                    <div>
                      <h4 style={{ fontSize: 13, fontWeight: 600, color: 'var(--tx)', marginBottom: 8 }}>
                        Key Achievements:
                      </h4>
                      <ul style={{ margin: 0, paddingLeft: 16, color: 'var(--tx2)', fontSize: 13, lineHeight: 1.6 }}>
                        {item.highlights.map((highlight, i) => (
                          <li key={i} style={{ marginBottom: 4 }}>{highlight}</li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <div>
                      <h4 style={{ fontSize: 13, fontWeight: 600, color: 'var(--tx)', marginBottom: 8 }}>
                        Academic Details:
                      </h4>
                      <div style={{ fontSize: 13, color: 'var(--tx2)', lineHeight: 1.6 }}>
                        {item.cgpa && <p style={{ margin: '0 0 8px 0' }}>CGPA: {item.cgpa}</p>}
                        <p style={{ margin: 0 }}>Focused on Information Technology with specialization in modern web development and AI applications.</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Type Badge */}
              <div style={{
                position: 'absolute', top: 16, right: 16,
                fontSize: 10, fontFamily: 'var(--fm)', letterSpacing: '1px',
                color: getTypeColor(item.type), textTransform: 'uppercase',
                background: `${getTypeColor(item.type)}10`,
                padding: '4px 8px', borderRadius: 6,
              }}>
                {item.type}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div style={{
        marginTop: 60, padding: 30,
        background: 'linear-gradient(135deg, rgba(124,127,255,0.08), rgba(0,229,176,0.06))',
        border: '1px solid rgba(124,127,255,0.2)',
        borderRadius: 20,
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 30, textAlign: 'center',
      }}>
        <div>
          <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--a1)', marginBottom: 8 }}>
            {experience.length}
          </div>
          <div style={{ fontSize: 12, color: 'var(--tx2)', fontFamily: 'var(--fm)' }}>
            Professional Roles
          </div>
        </div>
        <div>
          <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--a2)', marginBottom: 8 }}>
            {education.length}
          </div>
          <div style={{ fontSize: 12, color: 'var(--tx2)', fontFamily: 'var(--fm)' }}>
            Academic Degrees
          </div>
        </div>
        <div>
          <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--a3)', marginBottom: 8 }}>
            2022
          </div>
          <div style={{ fontSize: 12, color: 'var(--tx2)', fontFamily: 'var(--fm)' }}>
            Career Start
          </div>
        </div>
        <div>
          <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--a4)', marginBottom: 8 }}>
            2026
          </div>
          <div style={{ fontSize: 12, color: 'var(--tx2)', fontFamily: 'var(--fm)' }}>
            Graduation Year
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  )
}
