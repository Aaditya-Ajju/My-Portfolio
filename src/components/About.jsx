import { personal, experience, education, certifications, skills } from '../data/portfolio'

const skillColors = {
  blue:   { border: 'rgba(124,127,255,0.3)', color: 'var(--a1)', bg: 'rgba(124,127,255,0.07)' },
  green:  { border: 'rgba(0,229,176,0.3)',   color: 'var(--a2)', bg: 'rgba(0,229,176,0.06)' },
  amber:  { border: 'rgba(255,179,71,0.3)',  color: 'var(--a4)', bg: 'rgba(255,179,71,0.06)' },
  purple: { border: 'rgba(180,130,255,0.3)', color: '#b482ff',   bg: 'rgba(180,130,255,0.06)' },
  teal:   { border: 'rgba(0,200,200,0.3)',   color: '#00c8c8',   bg: 'rgba(0,200,200,0.06)' },
}

function TimelineItem({ icon, date, title, sub, last }) {
  return (
    <div style={{ display: 'flex', gap: 18, paddingBottom: last ? 0 : 32, position: 'relative' }}>
      {!last && (
        <div style={{ position: 'absolute', left: 19, top: 40, bottom: 0, width: 1, background: 'var(--b1)' }} />
      )}
      <div style={{
        width: 40, height: 40, borderRadius: '50%',
        background: 'var(--s2)', border: '1px solid var(--b2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 16, flexShrink: 0,
      }}>{icon}</div>
      <div style={{ paddingTop: 6 }}>
        <div style={{ fontFamily: 'var(--fm)', fontSize: 10, color: 'var(--a1)', letterSpacing: '1px', marginBottom: 5 }}>{date}</div>
        <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 3 }}>{title}</div>
        <div style={{ fontSize: 13, color: 'var(--tx2)' }}>{sub}</div>
      </div>
    </div>
  )
}

export default function About() {
  const timelineItems = [
    ...experience.map(e => ({
      icon: e.icon,
      date: `${e.period} · ${e.type}`,
      title: `${e.role} @ ${e.company}`,
      sub: e.location,
    })),
    ...education.map(e => ({
      icon: e.icon,
      date: e.period,
      title: e.degree,
      sub: `${e.school} · CGPA: ${e.cgpa}`,
    })),
    ...certifications.map(c => ({
      icon: c.icon,
      date: c.year,
      title: c.name,
      sub: c.issuer,
    })),
  ]

  return (
    <section id="about" className="section-wrap" style={{ paddingTop: 0 }}>
      <p style={{ fontFamily: 'var(--fm)', fontSize: 11, color: 'var(--a1)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 10 }}>
        About
      </p>
      <h2 style={{ fontSize: 'clamp(28px,3vw,44px)', fontWeight: 700, letterSpacing: '-1.5px', marginBottom: 14 }}>
        Background &amp; <span style={{ color: 'var(--a2)' }}>Skills</span>
      </h2>
      <p style={{ fontSize: 15, color: 'var(--tx2)', maxWidth: 520, marginBottom: 60, lineHeight: 1.75 }}>
        {personal.bio}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}>

        {/* Timeline */}
        <div>
          <h3 style={{ fontSize: 13, fontFamily: 'var(--fm)', color: 'var(--tx2)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 28 }}>
            Experience &amp; Education
          </h3>
          <div>
            {timelineItems.map((item, i) => (
              <TimelineItem key={i} {...item} last={i === timelineItems.length - 1} />
            ))}
          </div>
        </div>

        {/* Skills */}
        <div>
          <h3 style={{ fontSize: 13, fontFamily: 'var(--fm)', color: 'var(--tx2)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 28 }}>
            Technical Skills
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {skills.map(group => {
              const c = skillColors[group.color] || skillColors.blue
              return (
                <div key={group.group}>
                  <div style={{ fontFamily: 'var(--fm)', fontSize: 11, color: c.color, letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: 10 }}>
                    {group.group}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {group.items.map(skill => (
                      <span
                        key={skill}
                        style={{
                          fontSize: 13, fontWeight: 500,
                          padding: '6px 14px', borderRadius: 9,
                          background: c.bg, border: `1px solid ${c.border}`,
                          color: 'var(--tx)',
                          transition: 'all 0.2s',
                          cursor: 'default',
                        }}
                      >{skill}</span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          {/* What makes Aaditya different — recruiter box */}
          <div style={{
            marginTop: 40,
            background: 'linear-gradient(135deg, rgba(124,127,255,0.08), rgba(0,229,176,0.05))',
            border: '1px solid rgba(124,127,255,0.2)',
            borderRadius: 16,
            padding: '24px',
          }}>
            <div style={{ fontFamily: 'var(--fm)', fontSize: 11, color: 'var(--a1)', letterSpacing: '1.5px', marginBottom: 12 }}>WHY HIRE AADITYA</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                'Rare MERN + AI/LLM combination — ships full-stack AND intelligent features',
                'Production mindset: JWT, RBAC, DB optimization, Stripe webhooks',
                'Fast learner: Anthropic-certified, actively building with latest LLM tools',
                'Currently employed — proven reliable by Techkay since 2025',
              ].map((point, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, fontSize: 13, color: 'var(--tx2)', alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--a2)', flexShrink: 0 }}>✓</span>
                  {point}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
