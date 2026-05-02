import { useState, useRef, useEffect } from 'react'
import { personal, experience, education, certifications, skills, featuredProjects, labProjects } from '../data/portfolio'

const QUICK = [
  "What's Aaditya's tech stack?",
  "Tell me about the AI E-Commerce project",
  "Is he available to hire?",
  "What makes him stand out?",
]

// Local knowledge base response system
const getLocalResponse = (query) => {
  const q = query.toLowerCase()
  
  // Availability
  if (q.includes('available') || q.includes('hire') || q.includes('open')) {
    return `Yes! Aaditya is actively looking for full-time roles and freelance opportunities. He's currently working at Techkay but is open to new opportunities.\n\nYou can reach him at ${personal.email} or ${personal.phone}.`
  }
  
  // Tech stack / skills
  if (q.includes('stack') || q.includes('skill') || q.includes('technology') || q.includes('tech')) {
    const skillGroups = skills.map(s => `**${s.group}**: ${s.items.join(', ')}`).join('\n')
    return `Aaditya's tech stack:\n\n${skillGroups}\n\nHis core stack is MERN + AI, which is a strong differentiator.`
  }
  
  // Experience
  if (q.includes('experience') || q.includes('work') || q.includes('job')) {
    const exp = experience.map(e => `**${e.role}** at ${e.company} (${e.period})\n${e.highlights.slice(0, 2).join(' • ')}`).join('\n\n')
    return `Work Experience:\n\n${exp}`
  }
  
  // Education
  if (q.includes('education') || q.includes('degree') || q.includes('college') || q.includes('university')) {
    return `Education:\n\n**${education[0].degree}**\n${education[0].school}\n${education[0].period}\nCGPA: ${education[0].cgpa}`
  }
  
  // Projects - specific
  if (q.includes('project')) {
    return `Aaditya has worked on several key projects:\n\n1. **AI E-Commerce Platform** - Full-stack store with GPT-powered product discovery\n2. **PACT** - College placement management with 3-tier RBAC\n3. **AI Hub** - Multi-model LLM platform with voice commands\n\nPlus 10+ other projects including Calorie Counter, Task Manager Pro, Emergency Blood App, and more.\n\nCheck the Projects section for details!`
  }
  
  // What makes him stand out
  if (q.includes('stand out') || q.includes('unique') || q.includes('special') || q.includes('different')) {
    return `What makes Aaditya stand out:\n\n• **MERN + AI combination** - Very few developers bridge both full-stack and AI/LLM development\n• **Production experience** - Currently working at Techkay with real-world impact\n• **Strong fundamentals** - 8.72 CGPA with solid computer science background\n• **Diverse project portfolio** - From e-commerce to accessibility tools\n• **Continuous learner** - Latest certifications in MERN, Claude Code, and Java`
  }
  
  // Contact
  if (q.includes('contact') || q.includes('email') || q.includes('reach') || q.includes('phone')) {
    return `You can reach Aaditya at:\n\n📧 Email: ${personal.email}\n📱 Phone: ${personal.phone}\n💼 LinkedIn: ${personal.linkedin}\n🐙 GitHub: ${personal.github}\n\nHe typically responds within 24 hours!`
  }
  
  // Certifications
  if (q.includes('certif') || q.includes('course')) {
    return `Certifications:\n\n${certifications.map(c => `• ${c.name} (${c.issuer}, ${c.year})`).join('\n')}`
  }
  
  // Default response
  return `I can tell you about Aaditya's:\n\n• Tech stack & skills\n• Work experience\n• Education & certifications\n• Projects (AI E-Commerce, PACT, AI Hub, etc.)\n• Availability & contact info\n\nTry asking "What's his tech stack?" or "Tell me about his projects"\n\nYou can reach Aaditya at ${personal.email}`
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Hi! I'm Aaditya Raj 👋\nChat with me directly about my skills, projects, experience, or availability — I'm here to help!" }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const msgsRef = useRef()

  useEffect(() => {
    if (msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight
  }, [messages])

  // Listen for custom event to open chat
  useEffect(() => {
    const handleOpenChat = () => setOpen(true)
    window.addEventListener('openChat', handleOpenChat)
    return () => window.removeEventListener('openChat', handleOpenChat)
  }, [])

  const send = (text) => {
    const msg = text || input.trim()
    if (!msg || loading) return

    setMessages(prev => [...prev, { role: 'user', text: msg }])
    setInput('')
    setLoading(true)

    // Simulate thinking delay
    setTimeout(() => {
      const response = getLocalResponse(msg)
      setMessages(prev => [...prev, { role: 'bot', text: response }])
      setLoading(false)
    }, 500)
  }

  return (
    <div style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 200 }}>

      {/* Panel */}
      {open && (
        <div className="chat-panel">
          {/* Header */}
          <div style={{
            padding: '16px 20px', borderBottom: '1px solid var(--b1)',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            background: 'linear-gradient(135deg, rgba(124,127,255,0.08), transparent)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 38, height: 38, borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--a1), var(--a2))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16,
              }}>👨‍💻</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>Chat with Aaditya</div>
                <div style={{ fontSize: 11, fontFamily: 'var(--fm)', color: 'var(--a2)' }}>
                  ● Personal portfolio chat
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <a
                href="/Aaditya_Full_Stack_Resume.pdf"
                download
                style={{
                  fontSize: 11, fontFamily: 'var(--fm)',
                  background: 'var(--s1)', border: '1px solid var(--b1)',
                  borderRadius: 8, padding: '6px 12px',
                  color: 'var(--tx2)', cursor: 'pointer',
                  textDecoration: 'none',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.target.style.borderColor = 'var(--b2)'; e.target.style.color = 'var(--tx)' }}
                onMouseLeave={e => { e.target.style.borderColor = 'var(--b1)'; e.target.style.color = 'var(--tx2)' }}
              >↓ Resume</a>
              <button
                onClick={() => setOpen(false)}
                style={{ background: 'none', border: 'none', color: 'var(--tx2)', cursor: 'pointer', fontSize: 18, padding: '4px' }}
              >×</button>
            </div>
          </div>

          {/* Messages */}
          <div ref={msgsRef} style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {messages.map((m, i) => (
              <div key={i} style={{
                maxWidth: '90%',
                padding: '10px 14px',
                borderRadius: m.role === 'user' ? '14px 4px 14px 14px' : '4px 14px 14px 14px',
                fontSize: 13, lineHeight: 1.6,
                background: m.role === 'user' ? 'var(--a1)' : 'var(--s2)',
                color: m.role === 'user' ? '#fff' : 'var(--tx)',
                border: m.role === 'bot' ? '1px solid var(--b1)' : 'none',
                alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                whiteSpace: 'pre-wrap',
              }}>{m.text}</div>
            ))}
            {loading && (
              <div style={{
                alignSelf: 'flex-start', padding: '10px 14px',
                background: 'var(--s2)', border: '1px solid var(--b1)',
                borderRadius: '4px 14px 14px 14px',
                fontSize: 13, color: 'var(--tx2)',
              }}>Thinking…</div>
            )}
          </div>

          {/* Quick prompts */}
          {messages.length <= 1 && (
            <div style={{ padding: '0 12px 10px', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {QUICK.map((q, i) => (
                <button
                  key={i}
                  onClick={() => send(q)}
                  style={{
                    fontSize: 11, fontFamily: 'var(--fm)',
                    background: 'var(--s1)', border: '1px solid var(--b1)',
                    borderRadius: 100, padding: '5px 10px',
                    color: 'var(--tx2)', cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => { e.target.style.borderColor = 'var(--b2)'; e.target.style.color = 'var(--tx)' }}
                  onMouseLeave={e => { e.target.style.borderColor = 'var(--b1)'; e.target.style.color = 'var(--tx2)' }}
                >{q}</button>
              ))}
            </div>
          )}

          {/* Input */}
          <div style={{ padding: '12px 16px', borderTop: '1px solid var(--b1)', display: 'flex', gap: 8 }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              placeholder='Ask anything about Aaditya…'
              style={{
                flex: 1, background: 'var(--s1)', border: '1px solid var(--b1)',
                borderRadius: 10, padding: '9px 14px', fontSize: 13,
                color: 'var(--tx)', fontFamily: 'var(--fn)', outline: 'none',
              }}
            />
            <button
              onClick={() => send()}
              disabled={loading}
              style={{
                background: 'var(--a1)', border: 'none', borderRadius: 10,
                width: 36, height: 36, cursor: 'pointer', fontSize: 16,
                opacity: loading ? 0.5 : 1,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >↑</button>
          </div>
        </div>
      )}

      {/* Toggle button */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: 58, height: 58, borderRadius: '50%',
          background: open ? 'var(--bg3)' : 'var(--a1)',
          border: open ? '1px solid var(--b2)' : 'none',
          cursor: 'pointer', fontSize: 22,
          boxShadow: open ? 'none' : '0 8px 32px rgba(124,127,255,0.5)',
          transition: 'all 0.25s',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
      >{open ? '×' : '💬'}</button>
    </div>
  )
}
