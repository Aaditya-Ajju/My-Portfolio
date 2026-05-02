import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SkillsVisualization from './components/SkillsVisualization'
import Achievements from './components/Achievements'
import Timeline from './components/Timeline'
import FeaturedProjects from './components/FeaturedProjects'
import Lab from './components/Lab'
import About from './components/About'
import Contact from './components/Contact'
import ContactForm from './components/ContactForm'
import ChatWidget from './components/ChatWidget'
import CommandPalette from './components/CommandPalette'
import Footer from './components/Footer'

export default function App() {
  const [cmdOpen, setCmdOpen] = useState(false)

  // Global ⌘K / Ctrl+K listener
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setCmdOpen(o => !o)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <>
      <Navbar onCmdOpen={() => setCmdOpen(true)} />

      <main>
        <Hero />
        <FeaturedProjects />
        <Lab />
        <Achievements />
        <About />
        <SkillsVisualization />
        <Timeline />
        <Contact />
        <ContactForm />
      </main>

      <Footer />

      {/* Floating widgets */}
      <ChatWidget />
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
    </>
  )
}
