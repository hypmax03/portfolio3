import React, { useState, useEffect, useRef } from 'react'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import WhatIDo from './sections/WhatIDo'
import Projects from './sections/Projects'
import AboutMe from './sections/AboutMe'
import ProjectsPage from './sections/ProjectsPage'
import PlayGround from './sections/PlayGround'
import Footer from './sections/Footer'
import EyeBlinkTransition from './components/EyeBlinkTransition'
import PixelGamingBackground from './components/PixelGamingBackground'
import ContactDrawer from './components/ContactDrawer'
import PhysicsBallEasterEgg from './components/PhysicsBallEasterEgg'
import ExperimentalLoader from './components/ExperimentalLoader'
import PortfolioGoldfish from './components/PortfolioGoldfish'

export default function App() {
  const [isDark] = useState(true)
  const [isContactOpen, setIsContactOpen] = useState(false)
  const [blinkPhase, setBlinkPhase] = useState('idle') // 'idle' | 'closing' | 'closed' | 'opening'
  const isBlinkingRef = useRef(false)

  // Route state: '/' (Main page), '/projects' (Dedicated Projects showcase), or '/playground' (Dedicated Playground page)
  const [currentPath, setCurrentPath] = useState(() => {
    if (typeof window !== 'undefined') {
      const p = window.location.pathname
      const h = window.location.hash
      if (p === '/playground' || h === '#/playground' || h === '#playground') {
        return '/playground'
      }
      if (p === '/projects' || h === '#/projects' || h === '#projects') {
        return '/projects'
      }
    }
    return '/'
  })

  useEffect(() => {
    document.documentElement.classList.add('dark')
    document.documentElement.classList.remove('light')
  }, [])

  // Support browser back/forward buttons & URL hash changes
  useEffect(() => {
    const handlePopState = () => {
      const p = window.location.pathname
      const h = window.location.hash
      if (p === '/projects' || h === '#/projects' || h === '#projects') {
        setCurrentPath('/projects')
        window.scrollTo({ top: 0, behavior: 'instant' })
      } else if (p === '/about' || h === '#/about' || h === '#about') {
        setCurrentPath('/')
        setTimeout(() => {
          const el = document.getElementById('about')
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 100)
      } else if (p === '/playground' || h === '#/playground' || h === '#playground') {
        setCurrentPath('/playground')
      } else {
        setCurrentPath('/')
        if (h && h !== '#/' && h !== '#playground' && h !== '#projects') {
          if (h === '#contact') {
            setIsContactOpen(true)
            return
          }
          const targetId = h.replace('#', '')
          setTimeout(() => {
            const el = document.getElementById(targetId)
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }, 100)
        }
      }
    }

    window.addEventListener('popstate', handlePopState)
    window.addEventListener('hashchange', handlePopState)
    return () => {
      window.removeEventListener('popstate', handlePopState)
      window.removeEventListener('hashchange', handlePopState)
    }
  }, [])

  // Cinematic eye-blink navigation & route redirect transition
  const handleNavigate = (dest) => {
    // Open contact drawer directly without locking blink state
    if (dest === '#contact' || dest === 'contact') {
      setIsContactOpen(true)
      return
    }

    if (isBlinkingRef.current) return
    isBlinkingRef.current = true

    // Phase 1: Eyelids sweep shut
    setBlinkPhase('closing')

    // Phase 2: At 200ms, eyelids are completely closed
    setTimeout(() => {
      setBlinkPhase('closed')

      // Case 1: Dedicated Projects showcase page
      if (dest === '/projects' || dest === '#projects' || dest === 'projects') {
        setCurrentPath('/projects')
        window.history.pushState(null, '', '/projects')
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
      // Case 2: Section anchors from main landing page or sub-routes
      else if (
        dest === '/about' ||
        dest === '#about' ||
        dest === '/#about' ||
        dest === '/#what-i-do' ||
        dest === '#what-i-do' ||
        dest === 'what-i-do' ||
        dest === '/#skills' ||
        dest === '#skills' ||
        dest === 'skills'
      ) {
        const cleanId = dest.replace(/^\/?#?/, '')
        if (currentPath !== '/') {
          setCurrentPath('/')
          window.history.pushState(null, '', `/#${cleanId}`)
          setTimeout(() => {
            const el = document.getElementById(cleanId)
            if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' })
          }, 35)
        } else {
          const el = document.getElementById(cleanId)
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          window.history.pushState(null, '', `#${cleanId}`)
        }
      }
      // Case 3: Redirect to dedicated Playground page
      else if (dest === '/playground' || dest === '#playground') {
        setCurrentPath('/playground')
        window.history.pushState(null, '', '/playground')
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
      // Case 4: Redirect to Main Home page
      else if (dest === '/' || dest === '#home' || dest === 'home') {
        setCurrentPath('/')
        window.history.pushState(null, '', '/')
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
      // Case 5: Generic in-page anchor link
      else if (dest.startsWith('#')) {
        const targetId = dest.replace('#', '')
        if (targetId === 'home') {
          if (currentPath !== '/') {
            setCurrentPath('/')
            window.history.pushState(null, '', '/')
            setTimeout(() => {
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }, 35)
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' })
            window.history.pushState(null, '', '#home')
          }
        } else if (currentPath !== '/') {
          setCurrentPath('/')
          window.history.pushState(null, '', dest)
          setTimeout(() => {
            const el = document.getElementById(targetId)
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }, 35)
        } else {
          const el = document.getElementById(targetId)
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          window.history.pushState(null, '', dest)
        }
      }

      // Phase 3: Hold shut for 40ms, then trigger eyelid opening
      setTimeout(() => {
        setBlinkPhase('opening')

        // Phase 4: Settle back to idle once eyelids are fully open
        setTimeout(() => {
          setBlinkPhase('idle')
          isBlinkingRef.current = false
        }, 250)
      }, 40)
    }, 200)
  }

  return (
    <main className="min-h-screen relative bg-black text-[#F5F2ED]">
      {/* Short Experimental Geometric Loader (initial load only) */}
      <ExperimentalLoader />

      {/* Background compatibility wrapper */}
      <PixelGamingBackground isDark={isDark} currentPath={currentPath} />

      {/* Persistent Portfolio-Wide Living Goldfish (behind all foreground content) */}
      <PortfolioGoldfish />

      {/* Cinematic Eye Blink Page Transition Overlay */}
      <EyeBlinkTransition phase={blinkPhase} />

      {/* Slide-over Contact Drawer from the right side */}
      <ContactDrawer
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        isDark={isDark}
      />

      {/* Interactive Physics Ball Easter Egg (Trigger: type 'ball') */}
      <PhysicsBallEasterEgg isDark={isDark} />

      {/* Expressive Typography Navigation */}
      <Navbar
        isDark={isDark}
        currentPath={currentPath}
        onNavigate={handleNavigate}
        onOpenContact={() => setIsContactOpen(true)}
      />

      {/* Conditional Rendering: Main Page vs Dedicated Projects Showcase vs Dedicated Playground */}
      <div className="relative z-10">
        {currentPath === '/playground' ? (
          <PlayGround isDark={isDark} onNavigate={handleNavigate} onOpenContact={() => setIsContactOpen(true)} />
        ) : currentPath === '/projects' ? (
          <ProjectsPage isDark={isDark} onNavigate={handleNavigate} onOpenContact={() => setIsContactOpen(true)} />
        ) : (
          <>
            <Hero isDark={isDark} onOpenContact={() => setIsContactOpen(true)} onNavigate={handleNavigate} />
            <WhatIDo isDark={isDark} />
            <Projects isDark={isDark} onNavigate={handleNavigate} />
            <AboutMe isDark={isDark} />
            <Footer isDark={isDark} onOpenContact={() => setIsContactOpen(true)} onNavigate={handleNavigate} />
          </>
        )}
      </div>
    </main>
  )
}
