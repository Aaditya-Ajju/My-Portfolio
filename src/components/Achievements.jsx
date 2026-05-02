import { achievements } from '../data/portfolio'

export default function Achievements() {
  const getTypeColor = (type) => {
    const colors = {
      certification: 'var(--a1)',
      achievement: 'var(--a2)',
      academic: 'var(--a3)',
      professional: 'var(--a4)'
    }
    return colors[type] || 'var(--tx2)'
  }

  const getTypeLabel = (type) => {
    const labels = {
      certification: 'Certification',
      achievement: 'Achievement',
      academic: 'Academic',
      professional: 'Professional'
    }
    return labels[type] || 'Other'
  }

  return (
    <section id="achievements" className="section-wrap" style={{ paddingTop: 0 }}>
      <p style={{ fontFamily: 'var(--fm)', fontSize: 11, color: 'var(--a1)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 10 }}>
        Achievements
      </p>
      <h2 style={{ fontSize: 'clamp(28px,3vw,44px)', fontWeight: 700, letterSpacing: '-1.5px', marginBottom: 14 }}>
        Certifications & <span style={{ color: 'var(--a2)' }}>Milestones</span>
      </h2>
      <p style={{ fontSize: 15, color: 'var(--tx2)', maxWidth: 480, marginBottom: 50, lineHeight: 1.75 }}>
        Continuous learning and professional growth through certifications, academic excellence, and hands-on achievements.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
        {achievements.map((achievement, index) => (
          <div key={index} style={{
            background: 'var(--s1)', border: '1px solid var(--b1)',
            borderRadius: 16, padding: 24,
            transition: 'all 0.3s',
            position: 'relative', overflow: 'hidden',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'var(--s2)'
            e.currentTarget.style.borderColor = getTypeColor(achievement.type)
            e.currentTarget.style.transform = 'translateY(-4px)'
            e.currentTarget.style.boxShadow = `0 8px 32px ${getTypeColor(achievement.type)}20`
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'var(--s1)'
            e.currentTarget.style.borderColor = 'var(--b1)'
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = 'none'
          }}>
            {/* Icon and Type Badge */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: `${getTypeColor(achievement.type)}15`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 20,
              }}>{achievement.icon}</div>
              <div style={{ flex: 1 }}>
                <span style={{
                  fontSize: 10, fontFamily: 'var(--fm)', letterSpacing: '1px',
                  color: getTypeColor(achievement.type), textTransform: 'uppercase',
                  background: `${getTypeColor(achievement.type)}10`,
                  padding: '4px 8px', borderRadius: 6,
                }}>{getTypeLabel(achievement.type)}</span>
              </div>
            </div>

            {/* Content */}
            <h3 style={{ fontSize: 16, fontWeight: 600, color: 'var(--tx)', marginBottom: 8 }}>
              {achievement.title}
            </h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13, color: 'var(--tx2)', fontFamily: 'var(--fm)' }}>
                {achievement.issuer}
              </span>
              <span style={{ fontSize: 11, color: 'var(--tx3)', fontFamily: 'var(--fm)' }}>
                {achievement.year}
              </span>
            </div>

            {/* Decorative corner */}
            <div style={{
              position: 'absolute', top: -20, right: -20,
              width: 60, height: 60, borderRadius: '50%',
              background: `${getTypeColor(achievement.type)}05`,
            }} />
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div style={{
        marginTop: 60, padding: 30,
        background: 'linear-gradient(135deg, rgba(124,127,255,0.08), rgba(0,229,176,0.06))',
        border: '1px solid rgba(124,127,255,0.2)',
        borderRadius: 20,
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: 30, textAlign: 'center',
      }}>
        <div>
          <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--a1)', marginBottom: 8 }}>
            {achievements.filter(a => a.type === 'certification').length}+
          </div>
          <div style={{ fontSize: 12, color: 'var(--tx2)', fontFamily: 'var(--fm)' }}>
            Certifications
          </div>
        </div>
        <div>
          <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--a2)', marginBottom: 8 }}>
            8.86
          </div>
          <div style={{ fontSize: 12, color: 'var(--tx2)', fontFamily: 'var(--fm)' }}>
            CGPA Score
          </div>
        </div>
        <div>
          <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--a3)', marginBottom: 8 }}>
            29+
          </div>
          <div style={{ fontSize: 12, color: 'var(--tx2)', fontFamily: 'var(--fm)' }}>
            GitHub Projects
          </div>
        </div>
        <div>
          <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--a4)', marginBottom: 8 }}>
            1+
          </div>
          <div style={{ fontSize: 12, color: 'var(--tx2)', fontFamily: 'var(--fm)' }}>
            Years Experience
          </div>
        </div>
      </div>
    </section>
  )
}
