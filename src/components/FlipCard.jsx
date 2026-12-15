import React, { useState, useRef, useEffect } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from 'motion/react'

function hexToRgba(hex, alpha) {
  if (typeof hex !== 'string' || !hex.startsWith('#')) {
    return `rgba(0, 0, 0, ${alpha})`
  }
  const clean = hex.slice(1)
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean
  if (full.length !== 6) {
    return `rgba(0, 0, 0, ${alpha})`
  }
  const r = parseInt(full.slice(0, 2), 16)
  const g = parseInt(full.slice(2, 4), 16)
  const b = parseInt(full.slice(4, 6), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

/**
 * Interactive 3D black-chrome playing card with thin cardstock thickness,
 * dynamic graphite reflections during movement, spring flip, tilt, and drag.
 */
export default function FlipCard({
  front,
  back,
  axis = 'y',
  flipped,
  defaultFlipped = false,
  onFlipChange,
  onHoverChange,
  flipOnClick = true,
  draggable = true,
  dragDistance = 0,
  tilt = true,
  tiltMax = 10,
  glare = true,
  glareOpacity = 0.2,
  hoverScale = 1.03,
  perspective = 1200,
  stiffness = 175,
  damping = 22,
  radius = 16,
  background = '#070707',
  color = '#FFFFFF',
  shadow = true,
  shadowColor = '#000000',
  shadowOpacity = 0.45,
  className = '',
  ariaLabel,
  cursorType = 'card',
}) {
  const shouldReduceMotion = useReducedMotion()
  const [internalFlipped, setInternalFlipped] = useState(defaultFlipped)
  const [isHovered, setIsHovered] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [isFlipping, setIsFlipping] = useState(false)
  const [isCoarsePointer, setIsCoarsePointer] = useState(false)

  const cardRef = useRef(null)
  const dragMovedRef = useRef(false)
  const dragResetTimerRef = useRef(null)

  const isControlled = typeof flipped === 'boolean'
  const isFlipped = isControlled ? flipped : internalFlipped

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(hover: none) and (pointer: coarse)')
    const sync = () => setIsCoarsePointer(mq.matches)
    sync()
    mq.addEventListener?.('change', sync)
    return () => mq.removeEventListener?.('change', sync)
  }, [])

  useEffect(() => {
    return () => {
      if (dragResetTimerRef.current) clearTimeout(dragResetTimerRef.current)
    }
  }, [])

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)

  const springConfig = { stiffness, damping }
  const smoothX = useSpring(pointerX, springConfig)
  const smoothY = useSpring(pointerY, springConfig)

  const tiltRotateX = useTransform(smoothY, [-0.5, 0.5], [tiltMax, -tiltMax])
  const tiltRotateY = useTransform(smoothX, [-0.5, 0.5], [-tiltMax, tiltMax])

  const glareX = useTransform(smoothX, [-0.5, 0.5], [15, 85])
  const glareY = useTransform(smoothY, [-0.5, 0.5], [15, 85])
  const backGlareX = useTransform(smoothX, [-0.5, 0.5], axis === 'y' ? [85, 15] : [15, 85])
  const backGlareY = useTransform(smoothY, [-0.5, 0.5], axis === 'x' ? [85, 15] : [15, 85])
  const sheenPos = useTransform(smoothX, [-0.5, 0.5], [18, 82])
  const backSheenPos = useTransform(smoothX, [-0.5, 0.5], [82, 18])

  const frontGraphiteSheen = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, ${glareOpacity}), rgba(155, 155, 162, 0.06) 36%, rgba(0, 0, 0, 0) 65%), linear-gradient(118deg, transparent ${sheenPos}%, rgba(255, 255, 255, 0.14) calc(${sheenPos}% + 10%), rgba(120, 120, 126, 0.05) calc(${sheenPos}% + 18%), transparent calc(${sheenPos}% + 28%))`
  const backGraphiteSheen = useMotionTemplate`radial-gradient(circle at ${backGlareX}% ${backGlareY}%, rgba(255, 255, 255, ${glareOpacity}), rgba(155, 155, 162, 0.06) 36%, rgba(0, 0, 0, 0) 65%), linear-gradient(118deg, transparent ${backSheenPos}%, rgba(255, 255, 255, 0.14) calc(${backSheenPos}% + 10%), rgba(120, 120, 126, 0.05) calc(${backSheenPos}% + 18%), transparent calc(${backSheenPos}% + 28%))`

  const setFlippedState = (next) => {
    if (!isControlled) {
      setInternalFlipped(next)
    }
    onFlipChange?.(next)
  }

  const toggleFlip = () => {
    setFlippedState(!isFlipped)
  }

  const resetPointer = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  const handlePointerMove = (e) => {
    if (!tilt || shouldReduceMotion || e.pointerType === 'touch' || isDragging) return
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const xPct = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5))
    const yPct = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5))
    pointerX.set(xPct)
    pointerY.set(yPct)
  }

  const handlePointerEnter = (e) => {
    if (e.pointerType === 'mouse') {
      setIsHovered(true)
      onHoverChange?.(true)
    }
  }

  const handlePointerLeave = (e) => {
    if (e.pointerType === 'mouse') {
      setIsHovered(false)
      onHoverChange?.(false)
    }
    resetPointer()
  }

  const isNestedInteractive = (target, currentTarget) => {
    if (!(target instanceof Element) || target === currentTarget) return false
    const interactive = target.closest('a, button, input, select, textarea, [data-no-flip]')
    return Boolean(interactive && interactive !== currentTarget)
  }

  const handleClick = (e) => {
    if (isNestedInteractive(e.target, e.currentTarget)) return
    if (dragMovedRef.current) {
      dragMovedRef.current = false
      return
    }
    if (flipOnClick) {
      toggleFlip()
    }
  }

  const handleKeyDown = (e) => {
    if (isNestedInteractive(e.target, e.currentTarget)) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      if (flipOnClick) toggleFlip()
    } else if (e.key === 'Escape' && isFlipped) {
      e.stopPropagation()
      setFlippedState(false)
    }
  }

  const dragEnabled = draggable && !shouldReduceMotion
  const dragMode = !dragEnabled ? false : isCoarsePointer ? 'x' : true
  const resolvedDragConstraints = {
    top: -dragDistance,
    right: dragDistance,
    bottom: dragDistance,
    left: -dragDistance,
  }

  const isMoving = isHovered || isDragging || isFlipping

  const baseShadow = shadow
    ? isHovered || isDragging || isFlipped
      ? `0 22px 44px -14px ${hexToRgba(shadowColor, Math.min(1, shadowOpacity + 0.18))}`
      : `0 12px 28px -12px ${hexToRgba(shadowColor, shadowOpacity)}`
    : 'none'

  const flipTarget =
    axis === 'x'
      ? { rotateX: isFlipped ? 180 : 0 }
      : { rotateY: isFlipped ? 180 : 0 }

  const backFaceTransform =
    axis === 'x' ? 'translateZ(-1px) rotateX(180deg)' : 'translateZ(-1px) rotateY(180deg)'
  const frontFaceTransform =
    axis === 'x' ? 'translateZ(1px) rotateX(0deg)' : 'translateZ(1px) rotateY(0deg)'

  const borderColor =
    isMoving || isFlipped
      ? 'var(--playing-card-border-active)'
      : 'var(--playing-card-border)'

  return (
    <div
      ref={cardRef}
      style={{ perspective: `${perspective}px` }}
      className={`relative w-full h-full select-none ${className}`}
    >
      <motion.div
        role="button"
        tabIndex={0}
        aria-pressed={isFlipped}
        aria-label={ariaLabel}
        data-cursor={cursorType}
        drag={dragMode}
        dragConstraints={resolvedDragConstraints}
        dragElastic={0.22}
        dragMomentum={false}
        dragTransition={{ bounceStiffness: stiffness, bounceDamping: damping }}
        onDragStart={() => {
          dragMovedRef.current = false
          setIsDragging(true)
          resetPointer()
        }}
        onDrag={(_e, info) => {
          if (Math.hypot(info.offset.x, info.offset.y) > 6) {
            dragMovedRef.current = true
          }
        }}
        onDragEnd={() => {
          setIsDragging(false)
          if (dragResetTimerRef.current) clearTimeout(dragResetTimerRef.current)
          dragResetTimerRef.current = setTimeout(() => {
            dragMovedRef.current = false
          }, 90)
        }}
        whileHover={
          !shouldReduceMotion && !isDragging
            ? { scale: hoverScale }
            : undefined
        }
        whileDrag={
          !shouldReduceMotion
            ? { scale: Math.max(1, hoverScale * 0.99) }
            : undefined
        }
        transition={
          shouldReduceMotion
            ? { duration: 0.15 }
            : { type: 'spring', stiffness, damping }
        }
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerCancel={resetPointer}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        style={{
          touchAction: isCoarsePointer ? 'pan-y' : 'none',
          transformStyle: 'preserve-3d',
          borderRadius: `${radius}px`,
        }}
        className="relative w-full h-full cursor-pointer active:cursor-grabbing focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-primary)]"
      >
        {/* 3D Pointer Tilt Layer */}
        <motion.div
          style={{
            rotateX: tilt && !shouldReduceMotion ? tiltRotateX : 0,
            rotateY: tilt && !shouldReduceMotion ? tiltRotateY : 0,
            transformStyle: 'preserve-3d',
          }}
          className="relative w-full h-full"
        >
          {/* 3D Flip Layer */}
          <motion.div
            initial={false}
            animate={flipTarget}
            onAnimationStart={() => {
              if (!shouldReduceMotion) setIsFlipping(true)
            }}
            onAnimationComplete={() => {
              setIsFlipping(false)
            }}
            transition={
              shouldReduceMotion
                ? { duration: 0.18, ease: 'easeOut' }
                : { type: 'spring', stiffness, damping }
            }
            style={{ transformStyle: 'preserve-3d' }}
            className="relative w-full h-full"
          >
            {/* Physical Cardstock Core Thickness Rim */}
            <div
              aria-hidden="true"
              style={{
                transform: 'translateZ(0px)',
                borderRadius: `${radius}px`,
                backgroundColor: '#1a1a1c',
                border: '1px solid rgba(255, 255, 255, 0.4)',
              }}
              className="pointer-events-none absolute inset-0 w-full h-full"
            />

            {/* FRONT FACE */}
            <div
              aria-hidden={isFlipped}
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: frontFaceTransform,
                borderRadius: `${radius}px`,
                backgroundColor: background,
                color,
                border: `1px solid ${borderColor}`,
                boxShadow: baseShadow,
                pointerEvents: isFlipped ? 'none' : 'auto',
              }}
              className="absolute inset-0 w-full h-full overflow-hidden transition-[box-shadow,border-color] duration-200"
            >
              <div className="relative z-10 w-full h-full">{front}</div>

              {/* Dynamic Black-Chrome Graphite Sheen (visible only during movement) */}
              {glare && !shouldReduceMotion && (
                <motion.div
                  aria-hidden="true"
                  style={{
                    background: frontGraphiteSheen,
                    opacity: isMoving && !isFlipped ? 1 : 0,
                    borderRadius: `${radius}px`,
                  }}
                  className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-200"
                />
              )}
            </div>

            {/* BACK FACE */}
            <div
              aria-hidden={!isFlipped}
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: backFaceTransform,
                borderRadius: `${radius}px`,
                backgroundColor: background,
                color,
                border: `1px solid ${borderColor}`,
                boxShadow: baseShadow,
                pointerEvents: isFlipped ? 'auto' : 'none',
              }}
              className="absolute inset-0 w-full h-full overflow-hidden transition-[box-shadow,border-color] duration-200"
            >
              <div className="relative z-10 w-full h-full">{back}</div>

              {/* Dynamic Black-Chrome Graphite Sheen (visible only during movement) */}
              {glare && !shouldReduceMotion && (
                <motion.div
                  aria-hidden="true"
                  style={{
                    background: backGraphiteSheen,
                    opacity: isMoving && isFlipped ? 1 : 0,
                    borderRadius: `${radius}px`,
                  }}
                  className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-200"
                />
              )}
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}
