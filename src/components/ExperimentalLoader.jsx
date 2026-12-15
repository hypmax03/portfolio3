import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'

/**
 * Minimal monochrome initial-visit loader.
 * Plays once per browser session, inherits the active theme immediately,
 * and fades out cleanly without shifting page layout.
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

    let done = false
    let timer = null

    const dismiss = () => {
      if (done) return
      done = true
      setIsVisible(false)
      try {
        sessionStorage.setItem('manu_portfolio_loaded', '1')
      } catch {
        // Ignore storage restrictions
      }
    }

    const minDuration = shouldReduceMotion ? 160 : 620
    const startTime = performance.now()

    const scheduleDismiss = () => {
      if (timer) clearTimeout(timer)
      const elapsed = performance.now() - startTime
      const remaining = Math.max(0, minDuration - elapsed)
      timer = setTimeout(dismiss, remaining)
    }

    if (document.readyState === 'complete') {
      scheduleDismiss()
    } else {
      window.addEventListener('load', scheduleDismiss, { once: true })
      // Safety fallback in case an external resource (e.g. font CDN) stalls
      timer = setTimeout(dismiss, shouldReduceMotion ? 220 : 1200)
    }

    return () => {
      window.removeEventListener('load', scheduleDismiss)
      if (timer) clearTimeout(timer)
    }
  }, [isVisible, shouldReduceMotion])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: shouldReduceMotion ? 0.12 : 0.28,
              ease: 'easeOut',
            },
          }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[var(--bg-canvas)] text-[var(--text-primary)] overflow-hidden select-none pointer-events-none"
        >
          <div className="flex flex-col items-center justify-center px-6">
            <motion.span
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.28,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="font-display font-normal uppercase text-[clamp(4.25rem,12vw,6.25rem)] leading-none tracking-[-0.01em] text-[var(--text-primary)]"
            >
              M
            </motion.span>

            <div className="mt-5 w-28 sm:w-36 h-px bg-[var(--border-subtle)] overflow-hidden">
              <motion.div
                initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.54,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: 'left center' }}
                className="w-full h-full bg-[var(--text-primary)]"
              />
            </div>

            <motion.span
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.25,
                delay: shouldReduceMotion ? 0 : 0.08,
                ease: 'easeOut',
              }}
              className="mt-3.5 font-mono text-[10px] sm:text-[11px] font-normal uppercase tracking-[0.26em] text-[var(--text-secondary)] pl-[0.26em]"
            >
              LOADING
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
