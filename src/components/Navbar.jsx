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

  // Handle outside click to collapse on touch/mobile devices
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

  // Collapsed when scrolled down unless hovered (desktop) or expanded via tap (mobile)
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
    <motion.header
      initial={{ y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-4 sm:bottom-7 inset-x-0 z-50 flex justify-center pointer-events-none px-2 sm:px-4"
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
  )
}
