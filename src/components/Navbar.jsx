import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import ScribbleLoopNav from './ScribbleLoopNav'

export default function Navbar({ currentPath = '/', onNavigate, onOpenContact }) {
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
    if (link.name === 'Contact' && onOpenContact) {
      onOpenContact()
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
      <div className="md:hidden fixed top-3.5 inset-x-4 z-50 flex items-center justify-between pointer-events-none">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, navLinks[0])}
          className="pointer-events-auto rounded-full px-3.5 py-2 bg-[#111111] border border-[#292929] hover:bg-[#1C1C1C] flex items-center text-[#F5F2ED] transition-colors"
        >
          <span className="font-sans text-xs font-semibold tracking-wide uppercase leading-none text-[#FFFFFF]">
            Manu
          </span>
        </a>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu-drawer"
          className={`pointer-events-auto rounded-full relative w-11 h-11 flex items-center justify-center border transition-colors duration-200 cursor-pointer active:scale-95 ${
            isMobileMenuOpen
              ? 'bg-[#FFFFFF] border-[#FFFFFF] text-[#000000]'
              : 'bg-[#111111] border-[#292929] text-[#F5F2ED] hover:bg-[#1C1C1C] hover:border-[#A3A3A3]'
          }`}
        >
          <div className="w-5 h-3.5 flex flex-col justify-between items-center relative">
            <span
              className={`block h-0.5 w-5 rounded-full bg-current transition-transform duration-300 origin-center ${
                isMobileMenuOpen ? 'rotate-45 translate-y-[6px]' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-5 rounded-full bg-current transition-transform duration-300 origin-center ${
                isMobileMenuOpen ? '-rotate-45 -translate-y-[6px]' : ''
              }`}
            />
          </div>
        </button>
      </div>

      {/* 2. Mobile Navigation Drawer (< md) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div
            id="mobile-menu-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
            className="md:hidden fixed inset-0 z-40 flex justify-end"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setOpenMenuPath(null)}
              className="fixed inset-0 bg-[#000000]/80 cursor-pointer"
              aria-hidden="true"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={
                shouldReduceMotion
                  ? { duration: 0.18 }
                  : { type: 'spring', damping: 30, stiffness: 300, mass: 0.8 }
              }
              className="relative z-50 w-full sm:max-w-sm h-full flex flex-col justify-between bg-[#000000] border-l border-[#292929] text-[#F5F2ED] overflow-y-auto px-6 pt-20 pb-8"
            >
              <nav aria-label="Mobile Primary">
                <ul className="space-y-2.5">
                  {navLinks.map((link, idx) => {
                    const isLinkActive =
                      currentPath === '/projects'
                        ? link.name === 'Projects'
                        : currentPath === '/'
                        ? activeSection === link.id
                        : link.href === currentPath

                    return (
                      <li key={link.name}>
                        <a
                          href={link.href}
                          onClick={(e) => handleLinkClick(e, link)}
                          className={`btn-irregular flex items-center justify-between py-3 px-4 border transition-colors duration-200 group ${
                            isLinkActive
                              ? 'border-[#FFFFFF] bg-[#171717] text-[#FFFFFF]'
                              : 'border-[#292929] bg-[#111111] text-[#A3A3A3] hover:bg-[#1C1C1C] hover:text-[#FFFFFF]'
                          }`}
                        >
                          <div className="flex items-baseline gap-3.5">
                            <span
                              className={`text-xs font-mono ${
                                isLinkActive ? 'text-[#FFFFFF]' : 'text-[#A3A3A3]'
                              }`}
                            >
                              0{idx + 1}
                            </span>
                            <span
                              className={`font-display font-normal text-3xl uppercase tracking-[0.01em] ${
                                isLinkActive ? 'text-[#FFFFFF]' : 'text-[#F5F2ED]'
                              }`}
                            >
                              {link.name}
                            </span>
                          </div>
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </nav>

              <div className="pt-6 border-t border-[#292929] flex items-center justify-between text-xs font-mono text-[#A3A3A3]">
                <span className="text-[#F5F2ED]">Available for work</span>
                <span>Kerala, India</span>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* 3. Desktop & Tablet Centered Floating Capsule Navigation with Scribble Loop Nav (md+) */}
      {viewportMode !== 'mobile' && (
        <header className="hidden md:flex fixed top-4 inset-x-0 z-50 justify-center items-center px-6 pointer-events-none mt-3">
          <nav
            aria-label="Primary Navigation"
            className="pointer-events-auto relative rounded-full bg-[#111111] border border-[#292929] px-7 lg:px-8 h-12 lg:h-[52px] w-fit max-w-[calc(100vw-3rem)] inline-flex items-center justify-center"
          >
            <ScribbleLoopNav
              items={navLinks}
              active={activeNavIndex}
              onSelect={handleLinkClick}
              strokeColor="#FFFFFF"
              textColor="#A3A3A3"
              activeTextColor="#FFFFFF"
              labelClassName="font-sans font-medium tracking-[-0.01em]"
              size={viewportMode === 'tablet' ? 13.5 : 14.5}
              gap={viewportMode === 'tablet' ? 18 : 26}
              strokeWidth={2}
              leave="return"
              demo={false}
            />
          </nav>
        </header>
      )}
    </>
  )
}
