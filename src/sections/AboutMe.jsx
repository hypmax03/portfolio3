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
      className="relative w-full pt-16 sm:pt-20 lg:pt-24 pb-8 sm:pb-10 lg:pb-12 bg-transparent text-[#FFFFFF] overflow-x-clip selection:bg-[#FFFFFF] selection:text-[#000000]"
    >
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl mx-auto flex flex-col items-center text-center"
        >
          <p className="type-eyebrow text-[#A3A3A3]">
            A LITTLE ABOUT ME
          </p>

          <h2
            id="about-heading"
            className="mt-4 sm:mt-5 w-full font-display font-normal text-[clamp(2.5rem,6.4vw,5.25rem)] tracking-[-0.01em] leading-[0.94] text-[#FFFFFF]"
          >
            I build digital experiences with curiosity and code.
          </h2>

          <p className="mt-6 sm:mt-8 max-w-2xl font-sans font-normal text-[clamp(0.975rem,1.3vw,1.125rem)] leading-relaxed text-[#A3A3A3]">
            I&apos;m ManuAnand, a developer who enjoys building for the web, exploring new
            technologies, and turning ideas into useful experiences.
          </p>

          <div className="mt-8 sm:mt-10 w-full max-w-3xl grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {ABOUT_DETAILS.map((item) => (
              <div key={item.label} className="flex flex-col items-center text-center">
                <span className="font-mono text-[11px] font-normal uppercase tracking-[0.18em] text-[#A3A3A3]">
                  {item.label}
                </span>
                <span className="mt-2 font-sans text-sm sm:text-base font-medium text-[#FFFFFF]">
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
