import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const HEADLINE_LINES = [
  {
    id: 'line-1',
    className: '',
    words: [
      { text: 'I', step: 0, className: 'text-[#F5F2ED]' },
      { text: 'make', step: 1, className: 'text-[#F5F2ED]' },
    ],
  },
  {
    id: 'line-2',
    className: '',
    words: [
      { text: 'the', step: 2, className: 'text-[#A3A3A3]' },
      { text: 'web', step: 3, className: 'text-[#FFFFFF]' },
    ],
  },
  {
    id: 'line-3',
    className: 'tracking-[-0.02em]',
    words: [
      { text: 'look', step: 4, className: 'text-[#F5F2ED]' },
      { text: 'good.', step: 5, className: 'text-[#FFFFFF]' },
    ],
  },
]

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="home"
      className="relative w-full min-h-[100svh] flex flex-col justify-center bg-transparent text-[#F5F2ED] selection:bg-[#FFFFFF] selection:text-[#000000] overflow-x-clip z-10"
    >
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 pt-24 sm:pt-28 pb-12 sm:pb-14">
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
              className="inline-flex flex-wrap items-baseline justify-center lg:justify-start gap-x-2 font-sans text-[15px] sm:text-base lg:text-[18px] font-medium tracking-[0.01em] text-[#A3A3A3] mb-5 sm:mb-6 lg:mb-7"
            >
              <span>Hello, I&apos;m</span>{' '}
              <span className="font-sans text-3xl font-semibold tracking-tight leading-none text-[#FFFFFF] whitespace-nowrap">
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
              className="mt-7 sm:mt-9 lg:mt-10 font-sans text-[clamp(0.975rem,1.35vw,1.1875rem)] leading-[1.55] text-[#A3A3A3] max-w-[600px] mx-auto lg:mx-0 font-normal"
            >
              I build websites with a little creativity and a lot of attention to detail.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  )
}
