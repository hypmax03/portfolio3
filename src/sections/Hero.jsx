import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const HEADLINE_LINES = [
  {
    id: 'line-1',
    className: '',
    words: [
      { text: 'I', step: 0, className: 'text-[var(--text-strong)]' },
      { text: 'make', step: 1, className: 'text-[var(--text-strong)]' },
    ],
  },
  {
    id: 'line-2',
    className: '',
    words: [
      { text: 'the', step: 2, className: 'text-[var(--text-secondary)]' },
      { text: 'web', step: 3, className: 'text-[var(--text-primary)]' },
    ],
  },
  {
    id: 'line-3',
    className: 'tracking-[-0.02em]',
    words: [
      { text: 'look', step: 4, className: 'text-[var(--text-strong)]' },
      { text: 'good.', step: 5, className: 'text-[var(--text-primary)]' },
    ],
  },
]

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="home"
      className="relative w-full md:min-h-[100svh] md:flex md:flex-col md:justify-center bg-transparent text-[var(--text-strong)] selection:bg-[var(--text-primary)] selection:text-[var(--bg-canvas)] overflow-x-clip z-10"
    >
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 pt-24 pb-7 md:pt-28 md:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8">
          {/* Existing Editorial Hero Content (strictly preserved) */}
          <div className="lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left">
            {/* Editorial Introduction */}
            <motion.p
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.55,
                delay: shouldReduceMotion ? 0 : 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="inline-flex flex-wrap items-baseline justify-center lg:justify-start gap-x-2 font-sans text-[15px] sm:text-base lg:text-[18px] font-medium tracking-[0.01em] text-[var(--text-secondary)] mb-3.5 md:mb-6 lg:mb-7"
            >
              <span>Hello, I&apos;m</span>{' '}
              <span className="font-sans text-3xl font-semibold tracking-tight leading-none text-[var(--text-primary)] whitespace-nowrap">
                ManuAnand
              </span>
            </motion.p>

            {/* Oversized Heavy Condensed Display Headline (Anton) */}
            <h1 className="font-display font-normal text-[clamp(3.35rem,13vw,5.25rem)] md:text-[clamp(5rem,10vw,6.75rem)] lg:text-[clamp(5.5rem,7.6vw,8rem)] xl:text-[clamp(6.5rem,8vw,9rem)] leading-[0.88] tracking-[-0.015em]">
              {HEADLINE_LINES.map((line) => (
                <span key={line.id} className={`block ${line.className}`}>
                  {line.words.map((word, wordIdx) => (
                    <React.Fragment key={`${line.id}-${word.text}`}>
                      <span className="inline-block overflow-hidden align-bottom py-[0.14em] -my-[0.14em] pr-[0.12em] -mr-[0.12em]">
                        <motion.span
                          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: shouldReduceMotion ? 0 : 0.65,
                            delay: shouldReduceMotion ? 0 : 0.14 + word.step * 0.075,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className={`inline-block ${word.className}`}
                        >
                          {word.text}
                        </motion.span>
                      </span>
                      {wordIdx < line.words.length - 1 ? ' ' : null}
                    </React.Fragment>
                  ))}
                  {line.id !== 'line-3' ? <span className="sr-only"> </span> : null}
                </span>
              ))}
            </h1>

            {/* Supporting Description */}
            <motion.p
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.6,
                delay: shouldReduceMotion ? 0 : 0.58,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-5 md:mt-9 lg:mt-10 font-sans text-[clamp(0.975rem,1.35vw,1.1875rem)] leading-[1.55] text-[var(--text-secondary)] max-w-[600px] mx-auto lg:mx-0 font-normal"
            >
              I build websites with a little creativity and a lot of attention to detail.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  )
}
