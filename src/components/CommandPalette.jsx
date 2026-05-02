import { useState, useEffect, useRef } from 'react'

const ITEMS = [
  { icon: '🏠', label: 'Home', group: 'Navigate', action: () => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' }) },
  { icon: '💼', label: 'Featured Work', group: 'Navigate', action: () => document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' }) },
  { icon: '🔬', label: 'Project Lab', group: 'Navigate', action: () => document.getElementById('lab')?.scrollIntoView({ behavior: 'smooth' }) },
  { icon: '👤', label: 'About & Skills', group: 'Navigate', action: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) },
  { icon: '📬', label: 'Contact', group: 'Navigate', action: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) },
  { icon: '🛒', label: 'AI E-Commerce Platform', group: 'Projects', action: () => document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' }) },
  { icon: '🎓', label: 'PACT — Placement Assistant', group: 'Projects', action: () => document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' }) },
  { icon: '🤖', label: 'AI Hub — LLM Platform', group: 'Projects', action: () => document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' }) },
  { icon: '⌥', label: 'Open GitHub', group: 'Links', action: () => window.open('https://github.com/Aaditya-Ajju', '_blank') },
  { icon: 'in', label: 'Open LinkedIn', group: 'Links', action: () => window.open('https://linkedin.com/in/aaditya-raj-klu', '_blank') },
  { icon: '✉', label: 'Send Email', group: 'Links', action: () => window.location.href = 'mailto:aadityarajwebdev@gmail.com' },
  { icon: '↓', label: 'Download Resume', group: 'Links', action: () => window.open('/Aaditya_Full_Stack_Resume.pdf', '_blank') },
]

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('')
  const [idx, setIdx] = useState(0)
  const inputRef = useRef()

  const filtered = query
    ? ITEMS.filter(i => i.label.toLowerCase().includes(query.toLowerCase()) || i.group.toLowerCase().includes(query.toLowerCase()))
    : ITEMS

  useEffect(() => {
    if (open) {
      setQuery('')
      setIdx(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [open])

  useEffect(() => { setIdx(0) }, [query])

  const exec = (item) => {
    item.action()
    onClose()
  }

  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setIdx(i => Math.min(i + 1, filtered.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setIdx(i => Math.max(i - 1, 0)) }
    if (e.key === 'Enter' && filtered[idx]) exec(filtered[idx])
    if (e.key === 'Escape') onClose()
  }

  // Group items
  const groups = [...new Set(filtered.map(i => i.group))]

  if (!open) return null

  return (
    <div
      className="cmd-overlay"
      onClick={onClose}
    >
      <div className="cmd-box" onClick={e => e.stopPropagation()}>
        {/* Search input */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '18px 22px', borderBottom: '1px solid var(--b1)' }}>
          <span style={{ color: 'var(--tx2)', fontSize: 16 }}>⌕</span>
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={onKey}
            placeholder="Search projects, sections, links…"
            style={{
              flex: 1, background: 'transparent', border: 'none', outline: 'none',
              fontSize: 16, color: 'var(--tx)', fontFamily: 'var(--fn)',
            }}
          />
          <span style={{ fontFamily: 'var(--fm)', fontSize: 11, color: 'var(--tx2)', background: 'var(--s2)', border: '1px solid var(--b1)', borderRadius: 6, padding: '3px 8px' }}>ESC</span>
        </div>

        {/* Results */}
        <div style={{ maxHeight: 360, overflowY: 'auto' }}>
          {groups.map(group => {
            const groupItems = filtered.filter(i => i.group === group)
            let runningIdx = filtered.indexOf(groupItems[0])
            return (
              <div key={group}>
                <div style={{ padding: '10px 22px 6px', fontFamily: 'var(--fm)', fontSize: 10, color: 'var(--tx2)', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
                  {group}
                </div>
                {groupItems.map((item) => {
                  const globalIdx = filtered.indexOf(item)
                  const isActive = globalIdx === idx
                  return (
                    <div
                      key={item.label}
                      onClick={() => exec(item)}
                      onMouseEnter={() => setIdx(globalIdx)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 14,
                        padding: '11px 22px', cursor: 'pointer',
                        background: isActive ? 'var(--s2)' : 'transparent',
                        borderLeft: isActive ? '2px solid var(--a1)' : '2px solid transparent',
                        transition: 'all 0.12s',
                      }}
                    >
                      <span style={{ fontSize: 15, width: 24, textAlign: 'center', fontFamily: 'var(--fm)', fontWeight: 700 }}>{item.icon}</span>
                      <span style={{ fontSize: 14, color: isActive ? 'var(--tx)' : 'var(--tx2)', fontWeight: isActive ? 600 : 400 }}>{item.label}</span>
                      {isActive && <span style={{ marginLeft: 'auto', fontFamily: 'var(--fm)', fontSize: 11, color: 'var(--tx2)' }}>↵ enter</span>}
                    </div>
                  )
                })}
              </div>
            )
          })}
          {filtered.length === 0 && (
            <div style={{ padding: '32px', textAlign: 'center', color: 'var(--tx2)', fontSize: 14, fontFamily: 'var(--fm)' }}>
              No results for "{query}"
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{ padding: '10px 22px', borderTop: '1px solid var(--b1)', display: 'flex', gap: 16, fontFamily: 'var(--fm)', fontSize: 11, color: 'var(--tx2)' }}>
          <span>↑↓ navigate</span>
          <span>↵ select</span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  )
}
