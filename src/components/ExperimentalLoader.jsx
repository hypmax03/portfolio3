import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

/**
 * Lightweight experimental geometric intro loader.
 * Plays briefly once on initial site visit and transitions out cleanly
 * without blocking or re-triggering on route or UI interactions.
 */
export default function ExperimentalLoader() {
  const shouldReduceMotion = useReducedMotion()
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    try {
      return !sessionStorage.getItem('manu_portfolio_loaded')
    } catch {
      return true
    }
  })

  useEffect(() => {
    if (!isVisible) return

    const duration = shouldReduceMotion ? 220 : 820
    const timer = setTimeout(() => {
      setIsVisible(false)
      try {
        sessionStorage.setItem('manu_portfolio_loaded', '1')
      } catch {
        // Ignore storage restrictions
      }
    }, duration)

    return () => clearTimeout(timer)
  }, [isVisible, shouldReduceMotion])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{
            y: shouldReduceMotion ? 0 : '-100%',
            opacity: shouldReduceMotion ? 0 : 1,
            transition: {
              duration: shouldReduceMotion ? 0.18 : 0.55,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black overflow-hidden select-none pointer-events-none"
        >
          {/* Layered abstract geometric collage shapes */}
          <div className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center">
            {/* Electric Lime circle */}
            <motion.div
              initial={shouldReduceMotion ? { scale: 1 } : { scale: 0.4, x: -30, y: -20, rotate: -25 }}
              animate={{ scale: 1, x: -24, y: -18, rotate: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="absolute w-20 h-20 rounded-full bg-[#C7F36B]"
            />

            {/* Hot Pink tilted block */}
            <motion.div
              initial={shouldReduceMotion ? { scale: 1 } : { scale: 0.4, x: 32, y: -16, rotate: 35 }}
              animate={{ scale: 1, x: 26, y: -12, rotate: 14 }}
              transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="absolute w-18 h-24 rounded-[18px] bg-[#FF5C9A]"
            />

            {/* Creative Purple diamond */}
            <motion.div
              initial={shouldReduceMotion ? { scale: 1 } : { scale: 0.4, x: -16, y: 28, rotate: 0 }}
              animate={{ scale: 1, x: -14, y: 24, rotate: 45 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="absolute w-16 h-16 rounded-[10px] bg-[#8B6BFF]"
            />

            {/* Vibrant Magenta pill */}
            <motion.div
              initial={shouldReduceMotion ? { scale: 1 } : { scale: 0.4, x: 24, y: 26, rotate: -20 }}
              animate={{ scale: 1, x: 22, y: 22, rotate: -8 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="absolute w-20 h-11 rounded-full bg-[#E94ACB]"
            />

            {/* Crisp Charcoal Center Monogram Mark */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, delay: 0.12 }}
              className="relative z-10 w-16 h-16 rounded-2xl bg-[#171719] border-2 border-[#F5F2ED] flex items-center justify-center"
            >
              <span className="font-display font-normal text-2xl tracking-wider text-[var(--text-strong)]">
                MA
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
