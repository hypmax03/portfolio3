import React, { useState, useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import WhatIDoCard from '../components/WhatIDoCard'
import { SuitIcon } from '../components/WhatIDoArtwork'
import ToolDock from '../components/ToolDock'
import {
  bindAudioUnlockOnFirstGesture,
  playCardFlipSound,
  playCardShuffleSound,
} from '../utils/cardSounds'

const SERVICE_CARDS = [
  {
    id: 'promo',
    suit: 'spade',
    title: 'Landing Page',
    mobileDescription: 'Focused websites that introduce brands and guide visitor action.',
    description:
      'I build focused websites that introduce a brand, highlight what it offers, and guide visitors towards taking action.',
  },
  {
    id: 'ecommerce',
    suit: 'club',
    title: 'E-commerce Websites',
    mobileDescription: 'Online stores for exploring products and completing purchases.',
    description:
      'I create online stores that make it easier to explore products, understand details, and complete purchases.',
  },
  {
    id: 'ai',
    suit: 'heart',
    title: 'AI-powered Applications',
    mobileDescription: 'AI tools that streamline tasks and generate useful content.',
    description:
      'I build applications that use AI to make useful tasks easier, from generating content to working with information.',
  },
  {
    id: 'dashboards',
    suit: 'diamond',
    title: 'Dashboards & Management Systems',
    mobileDescription: 'Practical dashboards for organising information and workflows.',
    description:
      'I develop practical dashboards and management tools that help people organise information, track activity, and manage everyday workflows.',
  },
]

// Plays the initial shuffle animation at most once per page visit
let hasPlayedShuffleThisVisit = false

export default function WhatIDo({ isDark = true }) {
  const shouldReduceMotion = useReducedMotion()
  const [flippedId, setFlippedId] = useState(null)
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [isDeckHovered, setIsDeckHovered] = useState(false)
  const [layoutMode, setLayoutMode] = useState('mobile')
  const [isCompactDesktop, setIsCompactDesktop] = useState(true)
  const [phase, setPhase] = useState(() =>
    hasPlayedShuffleThisVisit ? 'ready' : 'waiting'
  )

  const sectionRef = useRef(null)
  const cardRefs = useRef({})
  const timersRef = useRef([])

  // Bind silent AudioContext unlock on first user interaction
  useEffect(() => {
    bindAudioUnlockOnFirstGesture()
  }, [])

  // Track mobile (<768), tablet (768-1023), and desktop (>=1024) breakpoints
  useEffect(() => {
    const syncViewport = () => {
      const w = window.innerWidth
      if (w < 768) setLayoutMode('mobile')
      else if (w < 1024) setLayoutMode('tablet')
      else setLayoutMode('desktop')
      setIsCompactDesktop(w < 1280)
    }
    syncViewport()
    window.addEventListener('resize', syncViewport)
    return () => window.removeEventListener('resize', syncViewport)
  }, [])

  // One-time entrance shuffle + sequential deal when section enters viewport
  useEffect(() => {
    if (shouldReduceMotion || hasPlayedShuffleThisVisit) {
      hasPlayedShuffleThisVisit = true
      return
    }

    const target = sectionRef.current
    if (!target) return

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || hasPlayedShuffleThisVisit) return
        hasPlayedShuffleThisVisit = true
        io.disconnect()

        setPhase('shuffle')
        playCardShuffleSound()

        const dealTimer = setTimeout(() => {
          setPhase('deal')
        }, 500)

        const readyTimer = setTimeout(() => {
          setPhase('ready')
        }, 1250)

        timersRef.current.push(dealTimer, readyTimer)
      },
      { threshold: 0.22 }
    )

    io.observe(target)

    return () => {
      io.disconnect()
      timersRef.current.forEach((id) => clearTimeout(id))
      timersRef.current = []
    }
  }, [shouldReduceMotion])

  // Close flipped card when clicking/tapping outside cards or pressing Escape
  useEffect(() => {
    if (!flippedId) return

    const handlePointerDown = (e) => {
      const clickedInsideCard = Object.values(cardRefs.current).some(
        (el) => el && el.contains(e.target)
      )
      if (!clickedInsideCard) {
        setFlippedId(null)
        playCardFlipSound(false)
      }
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setFlippedId(null)
        playCardFlipSound(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [flippedId])

  const handleSelectFlip = (id) => {
    const isClosingSame = flippedId === id
    setFlippedId(isClosingSame ? null : id)
    playCardFlipSound(!isClosingSame)
  }

  const effectivePhase = shouldReduceMotion ? 'ready' : phase

  return (
    <section
      id="what-i-do"
      ref={sectionRef}
      className="relative w-full pt-7 pb-9 md:py-16 lg:py-20 overflow-x-clip bg-transparent text-[var(--text-strong)] selection:bg-[var(--text-primary)] selection:text-[var(--bg-canvas)]"
    >
      <div className="relative max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12">
        {/* Centered Editorial Heading (preserved) */}
        <div className="flex flex-col items-center text-center mb-4 md:mb-10 lg:mb-12">
          <motion.h2
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: shouldReduceMotion ? 0.25 : 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="type-section-heading uppercase select-none text-[var(--text-strong)]"
          >
            WHAT <span className="text-[var(--text-primary)]">I</span> DO
          </motion.h2>
        </div>

        {/* Desktop: Symmetrical 4-Card Overlapping Fan | Tablet: Deck Carousel | Mobile: 2-Column Minimal Grid */}
        {layoutMode === 'desktop' ? (
          <div
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setIsDeckHovered(true)
            }}
            onPointerLeave={() => {
              setIsDeckHovered(false)
              setHoveredIndex(null)
            }}
            style={{ perspective: '1400px' }}
            className="relative mx-auto w-full h-[410px] xl:h-[445px] flex items-center justify-center"
          >
            {SERVICE_CARDS.map((card, index) => (
              <WhatIDoCard
                key={card.id}
                card={card}
                index={index}
                layout="desktop"
                phase={effectivePhase}
                isDeckHovered={isDeckHovered}
                hoveredIndex={hoveredIndex}
                isFlipped={flippedId === card.id}
                isCompactDesktop={isCompactDesktop}
                shouldReduceMotion={Boolean(shouldReduceMotion)}
                cardRef={(el) => {
                  cardRefs.current[`desktop-${card.id}`] = el
                }}
                onSelectFlip={handleSelectFlip}
                onHoverChange={setHoveredIndex}
              />
            ))}
          </div>
        ) : layoutMode === 'tablet' ? (
          /* Tablet: Horizontally Scrollable Playing-Card Deck */
          <div
            role="region"
            aria-label="Services playing card deck"
            tabIndex={0}
            className="flex items-center gap-5 overflow-x-auto snap-x snap-mandatory overscroll-x-contain px-10 py-5 no-scrollbar focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-primary)]"
          >
            {SERVICE_CARDS.map((card, index) => (
              <WhatIDoCard
                key={card.id}
                card={card}
                index={index}
                layout="mobile"
                phase="ready"
                isFlipped={flippedId === card.id}
                shouldReduceMotion={Boolean(shouldReduceMotion)}
                cardRef={(el) => {
                  cardRefs.current[`mobile-${card.id}`] = el
                }}
                onSelectFlip={handleSelectFlip}
                onHoverChange={setHoveredIndex}
              />
            ))}
          </div>
        ) : (
          /* Mobile: Clean Balanced 2-Column Grid (no deck overlap, flip, tilt, or shadows) */
          <div className="grid grid-cols-2 auto-rows-fr gap-3">
            {SERVICE_CARDS.map((card) => (
              <article
                key={card.id}
                className="h-full flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card-pure)] p-3.5 min-[375px]:p-4"
              >
                <div className="mb-4 text-[var(--text-primary)]">
                  <SuitIcon
                    suit={card.suit}
                    className="w-10 h-10 min-[375px]:w-11 min-[375px]:h-11 shrink-0"
                  />
                </div>

                <div>
                  <h3 className="font-sans text-[13px] min-[375px]:text-[14px] font-semibold leading-[1.2] tracking-[-0.015em] text-[var(--text-primary)]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 font-sans text-[11px] min-[375px]:text-xs font-normal leading-[1.45] text-[var(--text-secondary)]">
                    {card.mobileDescription}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Integrated Tools & Stack Technology Dock */}
        <div id="skills" className="mt-6 md:mt-10 lg:mt-4">
          <div className="flex flex-col items-center text-center mb-1 md:mb-2 lg:mb-0">
            <motion.h3
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: shouldReduceMotion ? 0.25 : 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="type-subsection-heading uppercase select-none text-[var(--text-subtle)]"
            >
              TOOLS <span className="text-[var(--text-primary)]">&amp;</span> STACK
            </motion.h3>
          </div>

          <div className="relative lg:-mt-4">
            <ToolDock isDark={isDark} />
          </div>
        </div>
      </div>
    </section>
  )
}
