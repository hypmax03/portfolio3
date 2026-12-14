import React, { useEffect, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { X, Mail, MapPin, Send, ArrowUpRight } from 'lucide-react'

export default function ContactDrawer({ isOpen, onClose }) {
  const shouldReduceMotion = useReducedMotion()
  const firstInputRef = useRef(null)

  // Close on Escape key & lock background body scroll
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
      // Focus first input after animation begins
      setTimeout(() => {
        firstInputRef.current?.focus()
      }, 150)
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  const drawerVariants = {
    closed: {
      x: '100%',
      opacity: shouldReduceMotion ? 0 : 1,
      transition: shouldReduceMotion
        ? { duration: 0.2 }
        : { type: 'spring', damping: 32, stiffness: 320, mass: 0.75 },
    },
    open: {
      x: '0%',
      opacity: 1,
      transition: shouldReduceMotion
        ? { duration: 0.25 }
        : { type: 'spring', damping: 30, stiffness: 300, mass: 0.8 },
    },
  }

  const backdropVariants = {
    closed: { opacity: 0 },
    open: { opacity: 1, transition: { duration: 0.25 } },
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Contact Drawer">
          {/* Dimmed & Blurred Backdrop */}
          <motion.div
            key="drawer-backdrop"
            variants={backdropVariants}
            initial="closed"
            animate="open"
            exit="closed"
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm cursor-pointer"
            aria-hidden="true"
          />

          {/* Slide-over Drawer Panel */}
          <motion.aside
            key="drawer-panel"
            variants={drawerVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="relative z-10 w-full sm:max-w-lg md:max-w-xl h-full flex flex-col justify-between border-l border-[#39363B] bg-[#171719] text-[#F5F2ED] overflow-y-auto"
            style={{
              paddingTop: 'env(safe-area-inset-top, 24px)',
              paddingBottom: 'env(safe-area-inset-bottom, 24px)',
            }}
          >
            {/* Top Bar with Badge, Title, and Close Button */}
            <div>
              <div className="p-6 sm:p-8 pb-4 flex items-start justify-between border-b border-[#39363B]">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-[#39363B] bg-[#222124] text-[#F5F2ED]">
                      Contact
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#C7F36B]" />
                    <span className="text-[11px] font-mono text-[#AAA6A4]">Available</span>
                  </div>

                  <h2 className="font-display font-normal text-[clamp(1.75rem,3.4vw,2.45rem)] uppercase leading-[0.95] tracking-[-0.01em] text-[#F5F2ED]">
                    Let&apos;s start a <span className="text-[#FF5C9A]">conversation.</span>
                  </h2>
                </div>

                {/* Close Button */}
                <button
                  onClick={onClose}
                  aria-label="Close Contact Panel"
                  className="btn-irregular-alt p-2.5 border border-[#39363B] bg-[#222124] hover:bg-[#FF5C9A] hover:border-[#FF5C9A] text-[#F5F2ED] hover:text-[#171719] transition-colors duration-200 cursor-pointer active:scale-95 group"
                >
                  <X className="w-5 h-5 transition-transform duration-200 group-hover:rotate-90" />
                </button>
              </div>

              {/* Subtitle & Introduction */}
              <div className="px-6 sm:px-8 pt-5 pb-2">
                <p className="text-xs sm:text-sm leading-relaxed text-[#AAA6A4]">
                  Have an exciting project, an engineering opportunity, or just want to chat about web technology and design? Send a message below and I&apos;ll reply promptly.
                </p>
              </div>

              {/* Formspree Form Component */}
              <div className="px-6 sm:px-8 py-4">
                <form action="https://formspree.io/f/mzdlakzq" method="POST">
                  {/* Name Input */}
                  <div className="mb-4">
                    <label
                      htmlFor="drawer-name"
                      className="block text-xs font-mono uppercase tracking-wider text-[#AAA6A4] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      ref={firstInputRef}
                      id="drawer-name"
                      name="name"
                      type="text"
                      required
                      className="w-full border border-[#39363B] rounded-xl px-4 py-2.5 text-sm bg-[#222124] text-[#F5F2ED] placeholder-[#AAA6A4]/60 transition-all focus:outline-none focus:border-[#C7F36B]"
                      placeholder="Your Name"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="mb-4">
                    <label
                      htmlFor="drawer-email"
                      className="block text-xs font-mono uppercase tracking-wider text-[#AAA6A4] mb-1.5"
                    >
                      Your Email
                    </label>
                    <input
                      id="drawer-email"
                      name="email"
                      type="email"
                      required
                      className="w-full border border-[#39363B] rounded-xl px-4 py-2.5 text-sm bg-[#222124] text-[#F5F2ED] placeholder-[#AAA6A4]/60 transition-all focus:outline-none focus:border-[#FF5C9A]"
                      placeholder="Your Email"
                    />
                  </div>

                  {/* Message Textarea */}
                  <div className="mb-5">
                    <label
                      htmlFor="drawer-message"
                      className="block text-xs font-mono uppercase tracking-wider text-[#AAA6A4] mb-1.5"
                    >
                      Your Message
                    </label>
                    <textarea
                      id="drawer-message"
                      name="message"
                      required
                      rows={5}
                      className="w-full border border-[#39363B] rounded-xl px-4 py-2.5 text-sm bg-[#222124] text-[#F5F2ED] placeholder-[#AAA6A4]/60 transition-all focus:outline-none focus:border-[#8B6BFF] resize-none"
                      placeholder="Your Message"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    id="send-btn"
                    type="submit"
                    className="btn-irregular w-full bg-[#C7F36B] text-[#171719] hover:bg-[#FF5C9A] px-6 py-3 font-sans font-semibold tracking-wide text-sm transition-colors duration-200 cursor-pointer active:scale-[0.99] flex items-center justify-center gap-2 group"
                  >
                    <span>Send Message</span>
                    <Send className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </form>
              </div>
            </div>

            {/* Bottom Quick Contact & Socials Bar */}
            <div className="p-6 sm:p-8 pt-4 border-t border-[#39363B] space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <a
                  href="mailto:manuanandam@gmail.com"
                  className="flex items-center gap-2.5 p-3 rounded-xl border border-[#39363B] bg-[#222124] text-[#F5F2ED] hover:border-[#C7F36B] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#C7F36B]" />
                  <span className="truncate font-mono">manuanandam@gmail.com</span>
                </a>

                <div className="flex items-center gap-2.5 p-3 rounded-xl border border-[#39363B] bg-[#222124] text-[#F5F2ED]">
                  <MapPin className="w-3.5 h-3.5 text-[#FF5C9A]" />
                  <span className="truncate font-mono">Kerala, India</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-mono pt-1 text-[#AAA6A4]">
                <span>Connect:</span>
                <div className="flex items-center gap-4">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#FF5C9A] transition-colors inline-flex items-center gap-0.5"
                  >
                    LinkedIn <ArrowUpRight className="w-3 h-3" />
                  </a>
                  <a
                    href="https://github.com/hypmax03"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#C7F36B] transition-colors inline-flex items-center gap-0.5"
                  >
                    GitHub <ArrowUpRight className="w-3 h-3" />
                  </a>
                  <a
                    href="https://instagram.com/manu_x03"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#8B6BFF] transition-colors inline-flex items-center gap-0.5"
                  >
                    Instagram <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
