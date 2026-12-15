import React from 'react'
import { motion, useReducedMotion } from 'motion/react'

const ABOUT_DETAILS = [
  { label: 'LOCATION', value: 'India' },
  { label: 'FOCUS', value: 'Web Development' },
  { label: 'STATUS', value: 'Open to opportunities' },
]

export default function AboutMe() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative w-full pt-12 md:pt-20 lg:pt-24 pb-8 md:pb-10 lg:pb-12 bg-transparent text-[var(--text-primary)] overflow-x-clip selection:bg-[var(--text-primary)] selection:text-[var(--bg-canvas)]"
    >
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl mx-auto flex flex-col items-center text-center"
        >
          <p className="type-eyebrow text-[var(--text-secondary)]">
            A LITTLE ABOUT ME
          </p>

          <h2
            id="about-heading"
            className="mt-4 md:mt-5 w-full font-display font-normal text-[clamp(2.2rem,7.2vw,5.25rem)] tracking-[-0.01em] leading-[1.02] sm:leading-[0.96] lg:leading-[0.94] text-balance text-[var(--text-primary)]"
          >
            I build digital experiences with curiosity and code.
          </h2>

          <p className="mt-6 md:mt-8 max-w-xl lg:max-w-2xl px-1 sm:px-0 font-sans font-normal text-[clamp(0.975rem,1.3vw,1.125rem)] leading-[1.7] md:leading-relaxed text-[var(--text-secondary)]">
            I&apos;m ManuAnand, a developer who enjoys building for the web, exploring new
            technologies, and turning ideas into useful experiences.
          </p>

          <div className="mt-9 md:mt-10 w-full max-w-3xl grid grid-cols-3 gap-2.5 min-[375px]:gap-4 sm:gap-8">
            {ABOUT_DETAILS.map((item) => (
              <div key={item.label} className="min-w-0 flex flex-col items-center text-center">
                <span className="font-mono text-[9.5px] min-[375px]:text-[10.5px] sm:text-[11px] font-normal uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[var(--text-secondary)] whitespace-nowrap">
                  {item.label}
                </span>
                <span className="mt-1.5 sm:mt-2 font-sans text-xs min-[375px]:text-[13px] sm:text-base font-medium leading-snug text-[var(--text-primary)] break-words">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
