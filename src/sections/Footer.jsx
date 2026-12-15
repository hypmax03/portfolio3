import React, { useState, useEffect, useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { Mail } from 'lucide-react'

const GithubIcon = ({ className = 'w-10 h-10' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      clipRule="evenodd"
    />
  </svg>
)

const LinkedinIcon = ({ className = 'w-10 h-10' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
)

const InstagramIcon = ({ className = 'w-10 h-10' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
)

const NOTE_LINES = [
  'Hey, glad you made it here.',
  'I enjoy turning ideas into things people can use.',
  'Have something interesting in mind?',
  "Let's build something together.",
]

const SOCIAL_TILES = [
  {
    name: 'Email',
    href: 'mailto:manuanandam@gmail.com',
    icon: Mail,
    ariaLabel: 'Send email to manuanandam@gmail.com',
    baseRotate: -8,
    hoverRotate: -2,
    yOffset: 6,
    zIndex: 10,
    external: false,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/manu-anand-a-3027b5305',
    icon: LinkedinIcon,
    ariaLabel: 'Open LinkedIn profile',
    baseRotate: 3,
    hoverRotate: 0,
    yOffset: -6,
    zIndex: 20,
    external: true,
  },
  {
    name: 'GitHub',
    href: 'https://github.com/hypmax03',
    icon: GithubIcon,
    ariaLabel: 'Open GitHub profile',
    baseRotate: -4,
    hoverRotate: 1,
    yOffset: 4,
    zIndex: 30,
    external: true,
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com/manu_x03',
    icon: InstagramIcon,
    ariaLabel: 'Open Instagram profile @manu_x03',
    baseRotate: 8,
    hoverRotate: 2,
    yOffset: -2,
    zIndex: 40,
    external: true,
  },
]

export default function Footer() {
  const footerRef = useRef(null)
  const isInView = useInView(footerRef, { once: true, amount: 0.15 })
  const shouldReduceMotion = useReducedMotion()

  const [localTime, setLocalTime] = useState('')

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date()
        const formatted = now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        })
        setLocalTime(formatted)
      } catch {
        setLocalTime('')
      }
    }

    updateTime()
    const timer = setInterval(updateTime, 15000)
    return () => clearInterval(timer)
  }, [])

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative w-full bg-transparent text-[var(--text-primary)] overflow-x-clip pt-6 pb-10 md:pt-6 md:pb-12 selection:bg-[var(--text-primary)] selection:text-[var(--bg-canvas)]"
    >
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Compact LET'S TALK. / HAVE AN IDEA? Contact Anchor Area */}
        <div
          id="lets-talk"
          className="scroll-mt-24 max-w-2xl mx-auto text-center mb-10 md:mb-12"
        >
          <span className="type-eyebrow text-[var(--text-secondary)] block">
            HAVE AN IDEA?
          </span>

          <h2 className="mt-3.5 md:mt-3 type-section-heading uppercase text-[var(--text-primary)]">
            LET&apos;S TALK.
          </h2>

          <div className="mt-5 md:mt-4 flex flex-wrap items-baseline justify-center gap-x-2.5 gap-y-1.5 font-mono">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
              CURRENTLY
            </span>
            <span className="text-xs text-[var(--text-primary)]">
              {localTime ? `Kerala, India · ${localTime} IST` : 'Kerala, India'}
            </span>
          </div>
        </div>

        {/* Central Tilted Note Card + 4 Overlapping Social Tiles */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-[600px] mx-auto flex flex-col items-center pb-3 sm:pb-2"
        >
          {/* Slightly Rotated Monochrome Notebook Card */}
          <div className="w-full rounded-[20px] sm:rounded-[24px] bg-[var(--surface-card)] border border-[var(--border-subtle)] px-5 pt-6 pb-20 sm:px-10 sm:pt-9 sm:pb-24 -rotate-[0.75deg] sm:-rotate-[1.75deg] transition-colors duration-300">
            <div className="pb-4 border-b border-[var(--border-subtle)]">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)] block">
                A NOTE FROM MANUANAND
              </span>
            </div>

            <div className="divide-y divide-[var(--border-subtle)]">
              {NOTE_LINES.map((line) => (
                <p
                  key={line}
                  className="py-4 font-sans text-[15.5px] sm:text-[20px] font-normal leading-snug tracking-[-0.015em] text-[var(--text-primary)] border-b border-transparent last:border-b-0"
                >
                  {line}
                </p>
              ))}
              <div aria-hidden="true" className="h-0 border-t border-[var(--border-subtle)]" />
            </div>
          </div>

          {/* 4 Overlapping Rounded-Square Social Tiles (Email, LinkedIn, GitHub, Instagram) */}
          <nav
            aria-label="Social Links"
            className="relative z-20 -mt-10 sm:-mt-16 flex items-center justify-center"
          >
            {SOCIAL_TILES.map((tile) => {
              const Icon = tile.icon
              return (
                <motion.a
                  key={tile.name}
                  href={tile.href}
                  target={tile.external ? '_blank' : undefined}
                  rel={tile.external ? 'noopener noreferrer' : undefined}
                  aria-label={tile.ariaLabel}
                  initial={false}
                  style={{
                    zIndex: tile.zIndex,
                    rotate: shouldReduceMotion ? tile.baseRotate * 0.5 : tile.baseRotate,
                    y: tile.yOffset,
                  }}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : {
                          y: tile.yOffset - 10,
                          rotate: tile.hoverRotate,
                          scale: 1.04,
                          zIndex: 50,
                        }
                  }
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="-mx-1 min-[375px]:-mx-1.5 sm:-mx-2.5 w-[68px] h-[68px] min-[375px]:w-[76px] min-[375px]:h-[76px] sm:w-[108px] sm:h-[108px] lg:w-[118px] lg:h-[118px] rounded-[18px] sm:rounded-[26px] bg-[var(--surface-card-pure)] border-[1.5px] border-[var(--text-primary)] text-[var(--text-primary)] hover:bg-[var(--surface-card)] flex items-center justify-center transition-colors duration-200 focus-visible:!outline focus-visible:!outline-2 focus-visible:!outline-[var(--text-primary)] focus-visible:outline-offset-4"
                >
                  <Icon
                    className="w-7 h-7 min-[375px]:w-8 min-[375px]:h-8 sm:w-11 sm:h-11 text-[var(--text-primary)]"
                    strokeWidth={1.65}
                  />
                </motion.a>
              )
            })}
          </nav>
        </motion.div>
      </div>
    </footer>
  )
}
