import React, { useState, useEffect, useRef, lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import WhatIDo from './sections/WhatIDo'
import Projects from './sections/Projects'
import AboutMe from './sections/AboutMe'
import Footer from './sections/Footer'
import EyeBlinkTransition from './components/EyeBlinkTransition'
import PixelGamingBackground from './components/PixelGamingBackground'
import PhysicsBallEasterEgg from './components/PhysicsBallEasterEgg'
import ExperimentalLoader from './components/ExperimentalLoader'
import PortfolioGoldfish from './components/PortfolioGoldfish'

const ProjectsPage = lazy(() => import('./sections/ProjectsPage'))
const PlayGround = lazy(() => import('./sections/PlayGround'))

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        return window.localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark'
      } catch {
        return 'dark'
      }
    }
    return 'dark'
  })

  const isDark = theme === 'dark'

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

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
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
      root.classList.remove('light')
    } else {
      root.classList.add('light')
      root.classList.remove('dark')
    }
    try {
      window.localStorage.setItem('portfolio-theme', theme)
    } catch {
      // Ignore storage errors
    }
  }, [theme, isDark])

  const scrollToFooterContact = (behavior = 'smooth') => {
    const target =
      document.getElementById('lets-talk') || document.getElementById('contact')
    if (target) {
      target.scrollIntoView({ behavior, block: 'start' })
    }
  }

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
          if (h === '#contact' || h === '#lets-talk') {
            setTimeout(() => scrollToFooterContact('smooth'), 100)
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
      // Case 2: Section anchors from main landing page or sub-routes (Contact / About / What I Do / Skills)
      else if (
        dest === '#contact' ||
        dest === 'contact' ||
        dest === '#lets-talk' ||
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
        const isContactDest =
          dest === '#contact' || dest === 'contact' || dest === '#lets-talk'
        const cleanId = isContactDest ? 'lets-talk' : dest.replace(/^\/?#?/, '')
        const hashTarget = isContactDest ? 'contact' : cleanId
        if (currentPath !== '/') {
          setCurrentPath('/')
          window.history.pushState(null, '', `/#${hashTarget}`)
          setTimeout(() => {
            if (isContactDest) {
              scrollToFooterContact('instant')
            } else {
              const el = document.getElementById(cleanId)
              if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' })
            }
          }, 35)
        } else {
          if (isContactDest) {
            scrollToFooterContact('instant')
          } else {
            const el = document.getElementById(cleanId)
            if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' })
          }
          window.history.pushState(null, '', `#${hashTarget}`)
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
    <main className="min-h-screen relative bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-300">
      {/* Short Experimental Geometric Loader (initial load only) */}
      <ExperimentalLoader />

      {/* Background compatibility wrapper */}
      <PixelGamingBackground isDark={isDark} currentPath={currentPath} />

      {/* Persistent Portfolio-Wide Living Goldfish (behind all foreground content) */}
      <PortfolioGoldfish />

      {/* Cinematic Eye Blink Page Transition Overlay */}
      <EyeBlinkTransition phase={blinkPhase} />

      {/* Interactive Physics Ball Easter Egg (Trigger: type 'ball') */}
      <PhysicsBallEasterEgg isDark={isDark} />

      {/* Expressive Typography Navigation + Theme Toggle */}
      <Navbar
        isDark={isDark}
        onToggleTheme={toggleTheme}
        currentPath={currentPath}
        onNavigate={handleNavigate}
      />

      {/* Conditional Rendering: Main Page vs Dedicated Projects Showcase vs Dedicated Playground */}
      <div className="relative z-10">
        {currentPath === '/playground' ? (
          <Suspense fallback={null}>
            <PlayGround
              isDark={isDark}
              onNavigate={handleNavigate}
              onOpenContact={() => handleNavigate('#contact')}
            />
          </Suspense>
        ) : currentPath === '/projects' ? (
          <Suspense fallback={null}>
            <ProjectsPage isDark={isDark} onNavigate={handleNavigate} />
          </Suspense>
        ) : (
          <>
            <Hero isDark={isDark} onNavigate={handleNavigate} />
            <WhatIDo isDark={isDark} />
            <Projects isDark={isDark} onNavigate={handleNavigate} />
            <AboutMe isDark={isDark} />
            <Footer isDark={isDark} onNavigate={handleNavigate} />
          </>
        )}
      </div>
    </main>
  )
}
