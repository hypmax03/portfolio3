import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'
import ScribbleLoopNav from './ScribbleLoopNav'

export default function Navbar({
  isDark = true,
  onToggleTheme,
  currentPath = '/',
  onNavigate,
}) {
  const navLinks = [
    { name: 'Home', href: currentPath === '/' ? '#home' : '/', id: 'home' },
    { name: 'Projects', href: '/projects', id: 'projects' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ]

  const shouldReduceMotion = useReducedMotion()
  const [openMenuPath, setOpenMenuPath] = useState(null)
  const isMobileMenuOpen = openMenuPath === currentPath
  const setIsMobileMenuOpen = (val) => {
    const next = typeof val === 'function' ? val(isMobileMenuOpen) : val
    setOpenMenuPath(next ? currentPath : null)
  }

  const [activeSection, setActiveSection] = useState('home')
  const [viewportMode, setViewportMode] = useState(() => {
    if (typeof window === 'undefined') return 'desktop'
    if (window.innerWidth < 768) return 'mobile'
    if (window.innerWidth < 1024) return 'tablet'
    return 'desktop'
  })

  // Track breakpoint so desktop ScribbleLoopNav does not run RAF on mobile screens
  useEffect(() => {
    const syncViewport = () => {
      const w = window.innerWidth
      if (w < 768) {
        setViewportMode('mobile')
      } else {
        setOpenMenuPath(null)
        setViewportMode(w < 1024 ? 'tablet' : 'desktop')
      }
    }
    window.addEventListener('resize', syncViewport)
    return () => window.removeEventListener('resize', syncViewport)
  }, [])

  // Scroll spy for active section highlight
  useEffect(() => {
    if (currentPath !== '/') return

    const sectionIds = ['home', 'projects', 'contact']

    const handleScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120) {
        setActiveSection('contact')
        return
      }
      if (window.scrollY < 200) {
        setActiveSection('home')
        return
      }

      const scrollPosition = window.scrollY + window.innerHeight * 0.35
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i]
        const el = document.getElementById(id)
        if (el && scrollPosition >= el.offsetTop) {
          setActiveSection(id)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [currentPath])

  // Close mobile menu on Escape & lock scroll
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpenMenuPath(null)
    }

    if (isMobileMenuOpen) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  const handleLinkClick = (e, link) => {
    e.preventDefault()
    setOpenMenuPath(null)
    if (link.name === 'Contact') {
      onNavigate?.('#contact')
      return
    }
    if (link.name === 'Projects') {
      onNavigate?.('/projects')
      return
    }
    onNavigate?.(link.href)
  }

  // Resolve 1-based active index for ScribbleLoopNav
  const activeNavIndex = (() => {
    if (currentPath === '/projects') {
      const idx = navLinks.findIndex((link) => link.id === 'projects')
      return idx >= 0 ? idx + 1 : 1
    }
    const found = navLinks.findIndex((link) => link.id === activeSection)
    return found >= 0 ? found + 1 : 1
  })()

  return (
    <>
      {/* 1. Compact Touch-Friendly Mobile Navigation (< md) */}
      <div className="md:hidden fixed top-3.5 inset-x-4 z-[60] flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2 pointer-events-auto">
          <a
            href="/"
            aria-label="Home"
            onClick={(e) => handleLinkClick(e, navLinks[0])}
            className="rounded-full h-10 min-w-[40px] px-3.5 bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:bg-[var(--surface-hover)] inline-flex items-center justify-center text-[var(--text-primary)] transition-colors duration-200 focus-visible:!outline focus-visible:!outline-2 focus-visible:!outline-[var(--text-primary)] focus-visible:outline-offset-2"
          >
            <span className="font-sans text-xs font-semibold tracking-wide uppercase leading-none text-[var(--text-primary)]">
              M
            </span>
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="relative w-10 h-10 shrink-0 rounded-full bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:bg-[var(--surface-hover)] text-[var(--text-primary)] inline-flex items-center justify-center transition-colors duration-200 cursor-pointer active:scale-95 focus-visible:!outline focus-visible:!outline-2 focus-visible:!outline-[var(--text-primary)] focus-visible:outline-offset-2"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <motion.span
                  key="mobile-moon"
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, rotate: -30, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, rotate: 30, scale: 0.8 }}
                  transition={{ duration: shouldReduceMotion ? 0.1 : 0.18, ease: 'easeOut' }}
                  className="inline-flex items-center justify-center"
                >
                  <Moon className="w-[16px] h-[16px]" strokeWidth={1.85} />
                </motion.span>
              ) : (
                <motion.span
                  key="mobile-sun"
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, rotate: -30, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, rotate: 30, scale: 0.8 }}
                  transition={{ duration: shouldReduceMotion ? 0.1 : 0.18, ease: 'easeOut' }}
                  className="inline-flex items-center justify-center"
                >
                  <Sun className="w-[16px] h-[16px]" strokeWidth={1.85} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu-drawer"
          className={`pointer-events-auto rounded-full relative w-10 h-10 flex items-center justify-center border transition-colors duration-200 cursor-pointer active:scale-95 focus-visible:!outline focus-visible:!outline-2 focus-visible:!outline-[var(--text-primary)] focus-visible:outline-offset-2 ${
            isMobileMenuOpen
              ? 'bg-[var(--text-primary)] border-[var(--text-primary)] text-[var(--bg-canvas)]'
              : 'bg-[var(--surface-card)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)] hover:border-[var(--border-hover)]'
          }`}
        >
          <span className="w-[18px] h-3 flex flex-col justify-between items-end relative">
            <span
              className={`block h-[1.5px] rounded-full bg-current transition-all duration-300 origin-center ${
                isMobileMenuOpen ? 'w-[18px] rotate-45 translate-y-[5.25px]' : 'w-[18px]'
              }`}
            />
            <span
              className={`block h-[1.5px] rounded-full bg-current transition-all duration-300 origin-center ${
                isMobileMenuOpen ? 'w-[18px] -rotate-45 -translate-y-[5.25px]' : 'w-3'
              }`}
            />
          </span>
        </button>
      </div>

      {/* 2. Minimal Monochrome Mobile Menu (< md) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.14 : 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden fixed inset-0 z-50 bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col items-center justify-center px-6 py-24 overflow-y-auto transition-colors duration-300"
          >
            <p className="type-eyebrow text-[var(--text-secondary)] mb-8">
              MENU
            </p>

            <nav aria-label="Mobile Primary" className="w-full max-w-xs">
              <ul className="flex flex-col items-center gap-6">
                {navLinks.map((link, idx) => {
                  const isLinkActive =
                    currentPath === '/projects'
                      ? link.name === 'Projects'
                      : currentPath === '/'
                      ? activeSection === link.id
                      : link.href === currentPath

                  return (
                    <motion.li
                      key={link.name}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: shouldReduceMotion ? 0.1 : 0.28,
                        delay: shouldReduceMotion ? 0 : 0.04 + idx * 0.045,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="w-full flex justify-center"
                    >
                      <a
                        href={link.href}
                        aria-current={isLinkActive ? 'page' : undefined}
                        onClick={(e) => handleLinkClick(e, link)}
                        className="group inline-flex items-baseline justify-center gap-3 px-5 py-2.5 min-h-[56px] active:scale-[0.97] transition-transform duration-150 focus-visible:!outline focus-visible:!outline-1 focus-visible:!outline-[var(--text-primary)] focus-visible:outline-offset-4"
                      >
                        <span className="font-mono text-[11px] tracking-[0.16em] text-[var(--text-secondary)]">
                          0{idx + 1}
                        </span>
                        <span
                          className={`font-display font-normal text-[clamp(2.75rem,12vw,3.6rem)] uppercase leading-[0.94] tracking-[0.01em] transition-colors duration-200 ${
                            isLinkActive
                              ? 'text-[var(--text-primary)]'
                              : 'text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {link.name}
                        </span>
                      </a>
                    </motion.li>
                  )
                })}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Desktop & Tablet Centered Floating Capsule Navigation + Theme Toggle (md+) */}
      {viewportMode !== 'mobile' && (
        <header className="hidden md:flex fixed top-4 inset-x-0 z-50 justify-center items-center px-6 pointer-events-none mt-3">
          <div className="inline-flex items-center gap-2.5 max-w-[calc(100vw-3rem)]">
            <nav
              aria-label="Primary Navigation"
              className="pointer-events-auto relative rounded-full bg-[var(--surface-card)] border border-[var(--border-subtle)] px-7 lg:px-8 h-12 lg:h-[52px] w-fit inline-flex items-center justify-center transition-colors duration-300"
            >
              <ScribbleLoopNav
                items={navLinks}
                active={activeNavIndex}
                onSelect={handleLinkClick}
                strokeColor={isDark ? '#FFFFFF' : '#20201E'}
                textColor={isDark ? '#A3A3A3' : '#77736D'}
                activeTextColor={isDark ? '#FFFFFF' : '#20201E'}
                labelClassName="font-sans font-medium tracking-[-0.01em]"
                size={viewportMode === 'tablet' ? 13.5 : 14.5}
                gap={viewportMode === 'tablet' ? 18 : 26}
                strokeWidth={2}
                leave="return"
                demo={false}
              />
            </nav>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="pointer-events-auto relative w-12 h-12 lg:w-[52px] lg:h-[52px] shrink-0 rounded-full bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:bg-[var(--surface-hover)] text-[var(--text-primary)] inline-flex items-center justify-center transition-colors duration-300 cursor-pointer focus-visible:!outline focus-visible:!outline-2 focus-visible:!outline-[var(--text-primary)] focus-visible:outline-offset-2"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isDark ? (
                  <motion.span
                    key="moon"
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, rotate: -30, scale: 0.8 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, rotate: 30, scale: 0.8 }}
                    transition={{ duration: shouldReduceMotion ? 0.1 : 0.2, ease: 'easeOut' }}
                    className="inline-flex items-center justify-center"
                  >
                    <Moon className="w-[18px] h-[18px]" strokeWidth={1.85} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="sun"
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, rotate: -30, scale: 0.8 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, rotate: 30, scale: 0.8 }}
                    transition={{ duration: shouldReduceMotion ? 0.1 : 0.2, ease: 'easeOut' }}
                    className="inline-flex items-center justify-center"
                  >
                    <Sun className="w-[18px] h-[18px]" strokeWidth={1.85} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </header>
      )}
    </>
  )
}
