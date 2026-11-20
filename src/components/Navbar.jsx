import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useReducedMotion } from 'framer-motion'

export default function Navbar({ isDark = true, currentPath = '/', onNavigate, onOpenContact }) {
  const navLinks = [
    { name: 'Home', href: currentPath === '/' ? '#home' : '/' },
    { name: 'What I Do', href: currentPath === '/' ? '#what-i-do' : '/#what-i-do' },
    { name: 'Projects', href: '/projects' },
    { name: 'About', href: currentPath === '/' ? '#about' : '/#about' },
    { name: 'Contact', href: '#contact' },
  ]

  const { scrollY } = useScroll()
  const shouldReduceMotion = useReducedMotion()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isExpandedOnMobile, setIsExpandedOnMobile] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [hoveredNav, setHoveredNav] = useState(null)
  const [activeSection, setActiveSection] = useState('home')
  const hoverTimeoutRef = useRef(null)
  const navContainerRef = useRef(null)

  // Track scroll state with hysteresis to eliminate jitter near threshold
  useEffect(() => {
    const unsubscribe = scrollY.on('change', (latest) => {
      setIsScrolled((prev) => {
        if (!prev && latest > 80) return true
        if (prev && latest < 35) return false
        return prev
      })
    })
    return () => unsubscribe()
  }, [scrollY])

  // Scroll spy to highlight active section in navbar
  useEffect(() => {
    if (currentPath !== '/') return

    const sectionIds = ['home', 'what-i-do', 'about', 'contact']

    const handleScroll = () => {
      // Near bottom of page -> contact
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120) {
        setActiveSection('contact')
        return
      }

      // Near top of page -> home
      if (window.scrollY < 200) {
        setActiveSection('home')
        return
      }

      const scrollPosition = window.scrollY + window.innerHeight * 0.35

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i]
        const el = document.getElementById(id)
        if (el) {
          const top = el.offsetTop
          if (scrollPosition >= top) {
            setActiveSection(id)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [currentPath])

  // Close mobile drawer on Escape key and lock background body scroll
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false)
      }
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

  // Automatically close mobile menu on route change or viewport expansion
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [currentPath])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Handle outside click to collapse on touch/desktop devices
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target)) {
        setIsExpandedOnMobile(false)
        setIsHovered(false)
      }
    }

    document.addEventListener('pointerdown', handleOutsideClick)
    return () => document.removeEventListener('pointerdown', handleOutsideClick)
  }, [])

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current)
    setIsHovered(true)
  }

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setIsHovered(false)
    }, 250)
    setHoveredNav(null)
  }

  // Collapsed when scrolled down unless hovered (desktop) or expanded via tap
  const isCollapsed = isScrolled && !isHovered && !isExpandedOnMobile

  // High-fidelity spring configuration for buttery-smooth pill morphing
  const springConfig = shouldReduceMotion
    ? { duration: 0.25 }
    : {
      type: 'spring',
      stiffness: 350,
      damping: 32,
      mass: 0.8,
    }

  return (
    <>
      {/* 1. Mobile Hamburger Button (visible on small screens only < md) */}
      <div className="md:hidden fixed top-4 right-4 sm:top-5 sm:right-6 z-50 pointer-events-auto">
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu-drawer"
          className={`relative w-11 h-11 rounded-full flex items-center justify-center border transition-all duration-300 backdrop-blur-xl cursor-pointer active:scale-95 shadow-lg ${
            isDark
              ? isMobileMenuOpen
                ? 'bg-neutral-800 border-white/30 text-white shadow-[0_0_20px_rgba(255,255,255,0.15)]'
                : 'bg-neutral-900/90 border-neutral-800 text-neutral-200 hover:border-neutral-700 hover:bg-neutral-900 shadow-[0_8px_30px_rgba(0,0,0,0.7)]'
              : isMobileMenuOpen
                ? 'bg-slate-100 border-slate-300 text-slate-900'
                : 'bg-white/90 border-slate-200 text-slate-800 hover:border-slate-300 hover:bg-white shadow-[0_8px_25px_rgba(15,23,42,0.1)]'
          }`}
        >
          <div className="w-5 h-3.5 flex flex-col justify-between items-center relative">
            <span
              className={`block h-0.5 w-5 rounded-full transition-transform duration-300 origin-center ${
                isDark ? 'bg-white' : 'bg-slate-900'
              } ${
                isMobileMenuOpen ? 'rotate-45 translate-y-[6px]' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-5 rounded-full transition-transform duration-300 origin-center ${
                isDark ? 'bg-white' : 'bg-slate-900'
              } ${
                isMobileMenuOpen ? '-rotate-45 -translate-y-[6px]' : ''
              }`}
            />
          </div>
        </button>
      </div>

      {/* 2. Mobile Navigation Drawer Overlay (visible on small screens only < md) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div
            id="mobile-menu-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
            className="md:hidden fixed inset-0 z-40 flex justify-end"
          >
            {/* Dimmed & Blurred Backdrop */}
            <motion.div
              key="mobile-menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm cursor-pointer"
              aria-hidden="true"
            />

            {/* Slide-over Drawer Panel */}
            <motion.aside
              key="mobile-menu-panel"
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={
                shouldReduceMotion
                  ? { duration: 0.2 }
                  : { type: 'spring', damping: 30, stiffness: 300, mass: 0.8 }
              }
              className={`relative z-50 w-full sm:max-w-sm h-full flex flex-col justify-between border-l backdrop-blur-2xl shadow-2xl overflow-y-auto ${
                isDark
                  ? 'bg-neutral-950/95 border-neutral-800/90 text-[#F4F4F6]'
                  : 'bg-white/95 border-slate-200/90 text-slate-900 shadow-[0_0_50px_rgba(0,0,0,0.15)]'
              }`}
              style={{
                paddingTop: 'max(env(safe-area-inset-top, 24px), 4.5rem)',
                paddingBottom: 'max(env(safe-area-inset-bottom, 24px), 1.5rem)',
                paddingLeft: '1.5rem',
                paddingRight: '1.5rem',
              }}
            >
              <div className="space-y-6">
                {/* Eyebrow Label */}
                <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] dark:border-white/[0.08] border-slate-200/80">
                  <span
                    className={`text-[11px] font-mono uppercase tracking-widest ${
                      isDark ? 'text-neutral-400' : 'text-slate-500'
                    }`}
                  >
                    [ 00 / NAVIGATION ]
                  </span>
                  <span
                    className={`text-[10px] font-mono tracking-wider ${
                      isDark ? 'text-neutral-500' : 'text-slate-400'
                    }`}
                  >
                    PORTFOLIO
                  </span>
                </div>

                {/* Nav Links */}
                <nav aria-label="Mobile Primary">
                  <ul role="list" className="space-y-2">
                    {navLinks.map((link, idx) => {
                      const linkId =
                        link.href === '#home' || link.href === '/'
                          ? 'home'
                          : link.href === '/projects'
                          ? 'projects'
                          : link.href.replace('/#', '').replace('#', '')
                      const isLinkActive =
                        currentPath === '/projects'
                          ? link.name === 'Projects'
                          : currentPath === '/'
                          ? activeSection === linkId && link.name !== 'Projects'
                          : link.href === currentPath

                      return (
                        <li key={link.name}>
                          <a
                            href={link.href}
                            onClick={(e) => {
                              e.preventDefault()
                              setIsMobileMenuOpen(false)
                              if (link.name === 'Contact' && onOpenContact) {
                                onOpenContact()
                                return
                              }
                              if (link.name === 'Projects') {
                                if (onNavigate) onNavigate('/projects')
                                return
                              }
                              if (onNavigate) {
                                onNavigate(link.href)
                              }
                            }}
                            className={`flex items-center justify-between py-3.5 px-4 rounded-2xl transition-all duration-200 group cursor-pointer ${
                              isLinkActive
                                ? isDark
                                  ? 'bg-white/10 text-white font-medium shadow-xs'
                                  : 'bg-slate-100 text-slate-950 font-medium'
                                : isDark
                                ? 'text-neutral-400 hover:text-white hover:bg-white/5'
                                : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex items-center gap-3.5">
                              <span
                                className={`text-xs font-mono tracking-wider ${
                                  isLinkActive
                                    ? isDark
                                      ? 'text-white'
                                      : 'text-slate-900'
                                    : isDark
                                    ? 'text-neutral-600'
                                    : 'text-slate-400'
                                }`}
                              >
                                0{idx + 1}
                              </span>
                              <span className="font-serif dm-serif-display text-2xl uppercase tracking-tight">
                                {link.name}
                              </span>
                            </div>

                            {isLinkActive ? (
                              <span
                                className={`w-2 h-2 rounded-full ${
                                  isDark
                                    ? 'bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]'
                                    : 'bg-slate-900'
                                }`}
                              />
                            ) : (
                              <span
                                className={`text-xs font-mono opacity-0 group-hover:opacity-100 transition-opacity ${
                                  isDark ? 'text-neutral-400' : 'text-slate-400'
                                }`}
                              >
                                ↗
                              </span>
                            )}
                          </a>
                        </li>
                      )
                    })}
                  </ul>
                </nav>
              </div>

              {/* Footer Info inside Drawer */}
              <div className="pt-6 border-t border-white/[0.08] dark:border-white/[0.08] border-slate-200/80 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                  </span>
                  <span
                    className={`text-xs font-mono uppercase tracking-wider ${
                      isDark ? 'text-neutral-300' : 'text-slate-700'
                    }`}
                  >
                    Available for work
                  </span>
                </div>
                <div
                  className={`text-[11px] font-mono leading-relaxed ${
                    isDark ? 'text-neutral-500' : 'text-slate-400'
                  }`}
                >
                  Manu Anand · Kerala, India (UTC+5:30)
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* 3. Desktop Floating Bottom Dock (hidden on small screens, shown only on md+) */}
      <motion.header
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="hidden md:flex fixed bottom-5 sm:bottom-7 inset-x-0 z-50 justify-center pointer-events-none px-4"
        style={{
          paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        }}
      >
      <motion.div
        ref={navContainerRef}
        layout
        whileHover={shouldReduceMotion ? {} : { y: -2 }}
        whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        transition={{
          layout: springConfig,
          y: { type: 'spring', stiffness: 400, damping: 25 },
        }}
        className={`pointer-events-auto origin-bottom rounded-full flex items-center justify-center border transition-colors duration-300 backdrop-blur-2xl max-w-[calc(100vw-1.5rem)] sm:max-w-none overflow-hidden ${isCollapsed
          ? 'px-3 xs:px-4 py-2'
          : 'px-2 xs:px-3 sm:px-4 py-2'
          } ${isDark
            ? 'bg-neutral-900/85 border-neutral-800/90 text-neutral-200 hover:border-neutral-700 hover:bg-neutral-900/95 shadow-[0_16px_45px_-5px_rgba(0,0,0,0.85)]'
            : 'bg-white/85 border-slate-200/90 text-slate-800 hover:border-slate-300 hover:bg-white/95 shadow-[0_20px_50px_-10px_rgba(15,23,42,0.12),0_4px_16px_rgba(15,23,42,0.04)]'
          }`}
        style={{
          boxShadow: isDark
            ? '0 14px 40px -5px rgba(0,0,0,0.75), 0 0 25px rgba(255,255,255,0.04), inset 0 0 0 1px rgba(255,255,255,0.08)'
            : undefined,
        }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {!isCollapsed ? (
            /* STATE 1: Full Navigation Links with Sliding Pill Highlight on Hover */
            <motion.nav
              key="expanded-links"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              onMouseLeave={() => setHoveredNav(null)}
              className="relative flex items-center gap-0.5 xs:gap-1 sm:gap-1.5 whitespace-nowrap overflow-x-auto no-scrollbar"
            >
              {navLinks.map((link) => {
                const linkId =
                  link.href === '#home' || link.href === '/'
                    ? 'home'
                    : link.href === '/projects'
                      ? 'projects'
                      : link.href.replace('/#', '').replace('#', '')
                const isLinkActive =
                  currentPath === '/projects'
                    ? link.name === 'Projects'
                    : currentPath === '/'
                      ? activeSection === linkId && link.name !== 'Projects'
                      : link.href === currentPath

                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onMouseEnter={() => setHoveredNav(link.name)}
                    onClick={(e) => {
                      e.preventDefault()
                      setIsExpandedOnMobile(false)
                      setIsHovered(false)
                      if (link.name === 'Contact' && onOpenContact) {
                        onOpenContact()
                        return
                      }
                      if (link.name === 'Projects') {
                        if (onNavigate) onNavigate('/projects')
                        return
                      }
                      if (onNavigate) {
                        onNavigate(link.href)
                      }
                    }}
                    className={`relative px-2 xs:px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] xs:text-[11px] sm:text-xs md:text-sm font-semibold tracking-normal xs:tracking-wider uppercase transition-colors duration-200 outline-none select-none z-10 ${
                      isDark
                        ? hoveredNav === link.name || isLinkActive
                          ? 'text-white'
                          : 'text-neutral-400 hover:text-white'
                        : hoveredNav === link.name || isLinkActive
                          ? 'text-slate-950'
                          : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {/* Floating Sliding Pill Background on Hover */}
                    {hoveredNav === link.name && (
                      <motion.span
                        layoutId="nav-pill-hover"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 30,
                        }}
                        className={`absolute inset-0 rounded-full -z-10 border ${
                          isDark
                            ? 'bg-white/[0.12] border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.12)]'
                            : 'bg-slate-100 border-slate-200/90 shadow-xs'
                        }`}
                      />
                    )}

                    <span className="relative z-10 flex items-center gap-1 xs:gap-1.5">
                      {link.name}
                      {isLinkActive && (
                        <motion.span
                          layoutId="nav-active-dot"
                          className={`w-1 h-1 rounded-full ${
                            isDark
                              ? 'bg-white shadow-[0_0_6px_rgba(255,255,255,0.9)]'
                              : 'bg-slate-900'
                          }`}
                        />
                      )}
                    </span>
                  </a>
                )
              })}
            </motion.nav>
          ) : (
            /* STATE 2: Collapsed "Available for work" status pill with glowing dot */
            <motion.div
              key="collapsed-status"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => {
                setIsExpandedOnMobile(true)
                setIsHovered(true)
              }}
              className="flex items-center gap-2 xs:gap-2.5 sm:gap-3 cursor-pointer select-none px-1 whitespace-nowrap group"
            >
              <span
                className={`text-[11px] xs:text-xs sm:text-sm font-medium tracking-normal whitespace-nowrap transition-colors duration-200 ${isDark ? 'text-[#F4F4F6] group-hover:text-white' : 'text-slate-900 group-hover:text-slate-950'
                  }`}
              >
                Available for work
              </span>

              {/* Glowing Pulse Status Aura */}
              <div className="flex items-center justify-center">
                <span
                  className={`relative flex h-3.5 w-3.5 sm:h-4 sm:w-4 items-center justify-center rounded-full border ${isDark
                    ? 'border-emerald-500/40 bg-emerald-500/10'
                    : 'border-emerald-600/30 bg-emerald-500/15'
                    }`}
                >
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 sm:h-2 sm:w-2 bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.header>
    </>
  )
}
