import { useState } from 'react'
import { personal } from '../data/portfolio'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required'
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    setIsSubmitting(true)
    setSubmitStatus(null)
    
    try {
      // Simulate API call - replace with actual email service
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Create mailto link as fallback
      const mailtoLink = `mailto:${personal.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`
      
      // Open email client dialog
      window.open(mailtoLink, '_blank')
      
      setSubmitStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
      
      // Reset status after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000)
      
    } catch (error) {
      setSubmitStatus('error')
      setTimeout(() => setSubmitStatus(null), 5000)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  return (
    <section id="contact-form" className="section-wrap" style={{ paddingTop: 0 }}>
      <p style={{ fontFamily: 'var(--fm)', fontSize: 11, color: 'var(--a1)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 10 }}>
        Get In Touch
      </p>
      <h2 style={{ fontSize: 'clamp(28px,3vw,44px)', fontWeight: 700, letterSpacing: '-1.5px', marginBottom: 14 }}>
        Send Me a <span style={{ color: 'var(--a2)' }}>Message</span>
      </h2>
      <p style={{ fontSize: 15, color: 'var(--tx2)', maxWidth: 480, marginBottom: 50, lineHeight: 1.75 }}>
        Have a project in mind or want to discuss opportunities? I'd love to hear from you. Send me a message and I'll get back to you within 24 hours.
      </p>

      <div style={{
        maxWidth: 600, margin: '0 auto',
        background: 'var(--s1)', border: '1px solid var(--b1)',
        borderRadius: 20, padding: 40,
      }}>
        {submitStatus === 'success' && (
          <div style={{
            background: 'rgba(0,229,176,0.1)', border: '1px solid var(--a2)',
            borderRadius: 12, padding: 16, marginBottom: 24,
            textAlign: 'center', color: 'var(--a2)',
          }}>
            <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>
              ✓ Message Sent Successfully!
            </div>
            <div style={{ fontSize: 13 }}>
              Your email client should open shortly. I'll respond within 24 hours.
            </div>
          </div>
        )}

        {submitStatus === 'error' && (
          <div style={{
            background: 'rgba(255,107,107,0.1)', border: '1px solid var(--a3)',
            borderRadius: 12, padding: 16, marginBottom: 24,
            textAlign: 'center', color: 'var(--a3)',
          }}>
            <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>
              ✗ Error Sending Message
            </div>
            <div style={{ fontSize: 13 }}>
              Please try again or email me directly at {personal.email}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 20 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 20 }}>
            <div>
              <label style={{ display: 'block', fontSize: 13, color: 'var(--tx)', marginBottom: 8, fontFamily: 'var(--fm)' }}>
                Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your Name"
                style={{
                  width: '100%', padding: '12px 16px',
                  background: 'var(--bg2)', border: `1px solid ${errors.name ? 'var(--a3)' : 'var(--b1)'}`,
                  borderRadius: 10, fontSize: 14, color: 'var(--tx)',
                  fontFamily: 'var(--fn)', outline: 'none',
                  transition: 'all 0.2s',
                }}
                onFocus={e => e.target.style.borderColor = 'var(--a1)'}
                onBlur={e => e.target.style.borderColor = errors.name ? 'var(--a3)' : 'var(--b1)'}
              />
              {errors.name && (
                <div style={{ fontSize: 11, color: 'var(--a3)', marginTop: 4, fontFamily: 'var(--fm)' }}>
                  {errors.name}
                </div>
              )}
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 13, color: 'var(--tx)', marginBottom: 8, fontFamily: 'var(--fm)' }}>
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="your.email@example.com"
                style={{
                  width: '100%', padding: '12px 16px',
                  background: 'var(--bg2)', border: `1px solid ${errors.email ? 'var(--a3)' : 'var(--b1)'}`,
                  borderRadius: 10, fontSize: 14, color: 'var(--tx)',
                  fontFamily: 'var(--fn)', outline: 'none',
                  transition: 'all 0.2s',
                }}
                onFocus={e => e.target.style.borderColor = 'var(--a1)'}
                onBlur={e => e.target.style.borderColor = errors.email ? 'var(--a3)' : 'var(--b1)'}
              />
              {errors.email && (
                <div style={{ fontSize: 11, color: 'var(--a3)', marginTop: 4, fontFamily: 'var(--fm)' }}>
                  {errors.email}
                </div>
              )}
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 13, color: 'var(--tx)', marginBottom: 8, fontFamily: 'var(--fm)' }}>
              Subject *
            </label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              placeholder="Project Inquiry | Job Opportunity | Collaboration"
              style={{
                width: '100%', padding: '12px 16px',
                background: 'var(--bg2)', border: `1px solid ${errors.subject ? 'var(--a3)' : 'var(--b1)'}`,
                borderRadius: 10, fontSize: 14, color: 'var(--tx)',
                fontFamily: 'var(--fn)', outline: 'none',
                transition: 'all 0.2s',
              }}
              onFocus={e => e.target.style.borderColor = 'var(--a1)'}
              onBlur={e => e.target.style.borderColor = errors.subject ? 'var(--a3)' : 'var(--b1)'}
            />
            {errors.subject && (
              <div style={{ fontSize: 11, color: 'var(--a3)', marginTop: 4, fontFamily: 'var(--fm)' }}>
                {errors.subject}
              </div>
            )}
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 13, color: 'var(--tx)', marginBottom: 8, fontFamily: 'var(--fm)' }}>
              Message *
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Tell me about your project, opportunity, or just say hello..."
              rows={6}
              style={{
                width: '100%', padding: '12px 16px',
                background: 'var(--bg2)', border: `1px solid ${errors.message ? 'var(--a3)' : 'var(--b1)'}`,
                borderRadius: 10, fontSize: 14, color: 'var(--tx)',
                fontFamily: 'var(--fn)', outline: 'none', resize: 'vertical',
                transition: 'all 0.2s',
              }}
              onFocus={e => e.target.style.borderColor = 'var(--a1)'}
              onBlur={e => e.target.style.borderColor = errors.message ? 'var(--a3)' : 'var(--b1)'}
            />
            {errors.message && (
              <div style={{ fontSize: 11, color: 'var(--a3)', marginTop: 4, fontFamily: 'var(--fm)' }}>
                {errors.message}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
            <a
              href={`mailto:${personal.email}`}
              style={{
                padding: '12px 24px',
                background: 'var(--s2)', border: '1px solid var(--b1)',
                borderRadius: 10, fontSize: 14, color: 'var(--tx)',
                textDecoration: 'none', fontFamily: 'var(--fn)', fontWeight: 600,
                transition: 'all 0.2s', cursor: 'pointer',
              }}
              onMouseEnter={e => {
                e.target.style.background = 'var(--s3)'
                e.target.style.borderColor = 'var(--b2)'
              }}
              onMouseLeave={e => {
                e.target.style.background = 'var(--s2)'
                e.target.style.borderColor = 'var(--b1)'
              }}
            >
              Open Email App ↗
            </a>
            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                padding: '12px 24px',
                background: isSubmitting ? 'var(--b1)' : 'var(--a1)',
                border: 'none', borderRadius: 10,
                fontSize: 14, color: '#fff',
                fontFamily: 'var(--fn)', fontWeight: 600,
                cursor: isSubmitting ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s',
                opacity: isSubmitting ? 0.7 : 1,
              }}
              onMouseEnter={e => {
                if (!isSubmitting) e.target.style.background = 'var(--a2)'
              }}
              onMouseLeave={e => {
                if (!isSubmitting) e.target.style.background = 'var(--a1)'
              }}
            >
              {isSubmitting ? 'Sending...' : 'Send Message →'}
            </button>
          </div>
        </form>

        <div style={{
          marginTop: 30, paddingTop: 30,
          borderTop: '1px solid var(--b1)',
          textAlign: 'center',
        }}>
          <div style={{ fontSize: 12, color: 'var(--tx2)', fontFamily: 'var(--fm)', marginBottom: 12 }}>
            Or reach out directly
          </div>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href={`mailto:${personal.email}`}
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '8px 16px', background: 'var(--s2)',
                border: '1px solid var(--b1)', borderRadius: 8,
                textDecoration: 'none', color: 'var(--tx)',
                fontSize: 12, fontFamily: 'var(--fm)', transition: 'all 0.2s',
              }}
              onMouseEnter={e => {
                e.target.style.background = 'var(--s3)'
                e.target.style.borderColor = 'var(--b2)'
              }}
              onMouseLeave={e => {
                e.target.style.background = 'var(--s2)'
                e.target.style.borderColor = 'var(--b1)'
              }}
            >
              ✉ {personal.email}
            </a>
            <a
              href={`tel:${personal.phone}`}
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '8px 16px', background: 'var(--s2)',
                border: '1px solid var(--b1)', borderRadius: 8,
                textDecoration: 'none', color: 'var(--tx)',
                fontSize: 12, fontFamily: 'var(--fm)', transition: 'all 0.2s',
              }}
              onMouseEnter={e => {
                e.target.style.background = 'var(--s3)'
                e.target.style.borderColor = 'var(--b2)'
              }}
              onMouseLeave={e => {
                e.target.style.background = 'var(--s2)'
                e.target.style.borderColor = 'var(--b1)'
              }}
            >
              ☎ {personal.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
