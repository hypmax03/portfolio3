import React, { useState, useEffect, useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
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
    baseRotate: -7,
    hoverRotate: -2,
    yOffset: 6,
    zIndex: 10,
    external: false,
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com',
    icon: LinkedinIcon,
    ariaLabel: 'Open LinkedIn',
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
    baseRotate: 8,
    hoverRotate: 3,
    yOffset: 8,
    zIndex: 30,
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
          hour: '2-digit',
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
      className="relative w-full bg-transparent text-[#FFFFFF] overflow-x-clip pt-4 sm:pt-6 pb-20 sm:pb-24 selection:bg-[#FFFFFF] selection:text-[#000000]"
    >
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Metadata Area */}
        <div className="flex flex-col sm:flex-row sm:justify-end mb-8 sm:mb-10">
          <div className="flex flex-col items-start sm:items-end text-left sm:text-right">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A3A3A3]">
              CURRENTLY
            </span>
            <span className="mt-1.5 font-sans text-sm text-[#FFFFFF]">
              {localTime ? `Kerala, India · ${localTime} IST` : 'Kerala, India'}
            </span>
          </div>
        </div>

        {/* Central Note Card + Overlapping Oversized Social Tiles */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-[600px] mx-auto flex flex-col items-center pb-6 sm:pb-8"
        >
          {/* Slightly Rotated Monochrome Notebook Card */}
          <div className="w-full rounded-[20px] sm:rounded-[24px] bg-[#111111] border border-[#292929] px-6 pt-7 pb-20 sm:px-10 sm:pt-9 sm:pb-24 -rotate-[0.75deg] sm:-rotate-[1.75deg]">
            <div className="pb-4 border-b border-[#292929]">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A3A3A3] block">
                A NOTE FROM MANUANAND
              </span>
            </div>

            <div className="divide-y divide-[#292929]">
              {NOTE_LINES.map((line) => (
                <p
                  key={line}
                  className="py-3.5 sm:py-4 font-sans text-[16px] sm:text-[20px] font-normal leading-snug tracking-[-0.015em] text-[#FFFFFF] border-b border-transparent last:border-b-0"
                >
                  {line}
                </p>
              ))}
              {/* Final ruled bottom line */}
              <div aria-hidden="true" className="h-0 border-t border-[#292929]" />
            </div>
          </div>

          {/* Overlapping Rounded-Square Monochrome Social Tiles */}
          <nav
            aria-label="Social Links"
            className="relative z-20 -mt-12 sm:-mt-16 flex items-center justify-center"
          >
            {SOCIAL_TILES.map((tile) => {
              const Icon = tile.icon
              return (
                <motion.a
                  key={tile.name}
                  href={tile.href}
                  target={tile.external ? '_blank' : undefined}
                  rel={tile.external ? 'noreferrer' : undefined}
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
                          zIndex: 40,
                        }
                  }
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="-mx-2 sm:-mx-3 w-[88px] h-[88px] sm:w-[116px] sm:h-[116px] lg:w-[128px] lg:h-[128px] rounded-[22px] sm:rounded-[28px] bg-[#000000] border-[1.5px] border-[#FFFFFF] text-[#FFFFFF] hover:bg-[#111111] flex items-center justify-center transition-colors duration-200 focus-visible:!outline focus-visible:!outline-2 focus-visible:!outline-[#FFFFFF] focus-visible:outline-offset-4"
                >
                  <Icon
                    className="w-9 h-9 sm:w-12 sm:h-12 text-[#FFFFFF]"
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
