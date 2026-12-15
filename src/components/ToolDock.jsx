import React, { useState, useRef, useEffect, useId, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence, useInView, useReducedMotion } from 'motion/react'
import { TECH_STACK } from '../data/techStack'
import { TechLogo } from './TechLogos'

const ENTRANCE_STORAGE_KEY = 'manu_tooldock_entered_v1'
let sessionHasEntered = false

function readPersistedEntrance() {
  if (sessionHasEntered) return true
  if (typeof window === 'undefined') return false
  try {
    const done = window.localStorage.getItem(ENTRANCE_STORAGE_KEY) === '1'
    if (done) sessionHasEntered = true
    return done
  } catch {
    return false
  }
}

function writePersistedEntrance() {
  sessionHasEntered = true
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(ENTRANCE_STORAGE_KEY, '1')
  } catch {
    // Ignore storage errors in private browsing or restricted contexts
  }
}

function getViewportEnv(width) {
  const mode = width < 768 ? 'mobile' : width < 1024 ? 'tablet' : 'desktop'
  const hasHover =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches
  return { mode, hasHover }
}

function isLowPerfDevice() {
  if (typeof navigator === 'undefined') return false
  const cores = typeof navigator.hardwareConcurrency === 'number' ? navigator.hardwareConcurrency : 8
  const mem = typeof navigator.deviceMemory === 'number' ? navigator.deviceMemory : 8
  return cores <= 2 || mem <= 2
}

/**
 * Computes gentle upward arch offset (in px) so center tiles rise softly above edge tiles.
 */
function getArchY(index, total, archHeight) {
  if (archHeight <= 0 || total <= 1) return 0
  const half = (total - 1) / 2
  const normalized = (index - half) / half // -1 .. +1
  return -archHeight * (1 - normalized * normalized)
}

/**
 * Calculates smooth symmetrical horizontal separation away from the active tile.
 */
function getNeighborSpreadX(index, focusIndex, isMobile) {
  if (focusIndex === null || isMobile) return 0
  const dist = Math.abs(index - focusIndex)
  if (dist === 0) return 0
  const dir = index < focusIndex ? -1 : 1
  if (dist === 1) return dir * 19
  if (dist === 2) return dir * 13
  if (dist === 3) return dir * 8
  if (dist === 4) return dir * 4
  return dir * 2
}

export default function ToolDock({ isDark = true }) {
  const shouldReduceMotion = useReducedMotion()
  const panelId = useId()

  const dockFrameRef = useRef(null)
  const scrollContainerRef = useRef(null)
  const dockTrackRef = useRef(null)
  const slotRefs = useRef([])
  const tileButtonRefs = useRef([])
  const panelRef = useRef(null)

  const isInView = useInView(dockFrameRef, { once: true, amount: 0.2 })

  const [env, setEnv] = useState(() => {
    const w = typeof window !== 'undefined' ? window.innerWidth : 1280
    return {
      ...getViewportEnv(w),
      containerWidth: w,
    }
  })
  const [lowPerf] = useState(() => isLowPerfDevice())

  // Persist entrance completion across visits so it runs only once on first-ever visit
  const [skipEntrance] = useState(() => readPersistedEntrance())
  const [entranceStarted, setEntranceStarted] = useState(() => skipEntrance)
  const [entranceDone, setEntranceDone] = useState(() => skipEntrance)

  const [hoveredInfo, setHoveredInfo] = useState(null) // { index, x, y }
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [panelPos, setPanelPos] = useState(null) // { top, left, placement: 'above' | 'below' }

  const isMobile = env.mode === 'mobile'
  const isTablet = env.mode === 'tablet'
  const canHover = env.hasHover && !isMobile

  // Responsive metrics
  const tileSize = isMobile ? 64 : isTablet ? 70 : 78
  const overlap = isMobile ? 6 : isTablet ? 12 : 14
  const archHeight = isMobile || shouldReduceMotion ? 0 : isTablet ? 20 : 32
  const activeScale = shouldReduceMotion ? 1 : isMobile ? 1.14 : isTablet ? 1.24 : 1.28
  const activeLift = shouldReduceMotion ? 0 : isMobile ? -6 : isTablet ? -15 : -18

  const stepWidth = tileSize - overlap
  const dockContentWidth = tileSize + (TECH_STACK.length - 1) * stepWidth
  const horizontalOverflowNeeded =
    isMobile || env.containerWidth < dockContentWidth + (isTablet ? 56 : 96)

  const hoveredIndex = hoveredInfo !== null ? hoveredInfo.index : null
  const focusIndex = hoveredIndex !== null ? hoveredIndex : selectedIndex

  // Trigger entrance once when dock first enters viewport on first-ever visit
  useEffect(() => {
    if (skipEntrance || shouldReduceMotion || !isInView || entranceStarted) return
    const raf = window.requestAnimationFrame(() => {
      setEntranceStarted(true)
      writePersistedEntrance()
    })
    return () => window.cancelAnimationFrame(raf)
  }, [skipEntrance, shouldReduceMotion, isInView, entranceStarted])

  // Observe container width & media capability changes cleanly
  useEffect(() => {
    const el = dockFrameRef.current
    if (!el || typeof window === 'undefined') return

    const updateEnv = (nextWidth) => {
      const w = typeof nextWidth === 'number' ? nextWidth : el.clientWidth || window.innerWidth
      const next = getViewportEnv(window.innerWidth)
      setEnv((prev) =>
        prev.mode === next.mode &&
        prev.hasHover === next.hasHover &&
        Math.abs(prev.containerWidth - w) < 2
          ? prev
          : { ...next, containerWidth: w }
      )
    }

    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect?.width
      updateEnv(w)
    })
    ro.observe(el)

    const hoverMq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const onMqChange = () => updateEnv()
    hoverMq.addEventListener?.('change', onMqChange)
    window.addEventListener('resize', onMqChange, { passive: true })

    return () => {
      ro.disconnect()
      hoverMq.removeEventListener?.('change', onMqChange)
      window.removeEventListener('resize', onMqChange)
    }
  }, [])

  // Clear hover state if switching to mobile/touch
  useEffect(() => {
    if (!canHover && hoveredInfo !== null) {
      const raf = window.requestAnimationFrame(() => setHoveredInfo(null))
      return () => window.cancelAnimationFrame(raf)
    }
    return undefined
  }, [canHover, hoveredInfo])

  const computePanelLayout = useCallback((idx) => {
    if (idx === null || typeof window === 'undefined') return null
    const btn = tileButtonRefs.current[idx]
    if (!btn) return null

    const rect = btn.getBoundingClientRect()
    const vw = window.innerWidth
    const vh = window.innerHeight
    const panelW = panelRef.current?.offsetWidth || 276
    const panelH = panelRef.current?.offsetHeight || 82
    const margin = 16
    const gap = 16

    let top = rect.top - panelH - gap
    let placement = 'above'
    if (top < 78) {
      top = rect.bottom + gap
      placement = 'below'
    }
    top = Math.max(margin, Math.min(top, vh - panelH - margin))

    const rawLeft = rect.left + rect.width / 2 - panelW / 2
    const left = Math.max(margin, Math.min(rawLeft, vw - panelW - margin))

    return { top, left, placement }
  }, [])

  // Refine open info panel position on layout/scroll/resize (skips initial null state)
  useEffect(() => {
    if (selectedIndex === null) return undefined

    let rafId = window.requestAnimationFrame(() => {
      const next = computePanelLayout(selectedIndex)
      if (!next) return
      setPanelPos((prev) =>
        prev &&
        Math.abs(prev.top - next.top) < 1 &&
        Math.abs(prev.left - next.left) < 1 &&
        prev.placement === next.placement
          ? prev
          : next
      )
    })

    const handleReposition = () => {
      window.cancelAnimationFrame(rafId)
      rafId = window.requestAnimationFrame(() => {
        const next = computePanelLayout(selectedIndex)
        if (next) setPanelPos(next)
      })
    }

    const scrollEl = scrollContainerRef.current
    window.addEventListener('resize', handleReposition, { passive: true })
    window.addEventListener('scroll', handleReposition, { passive: true })
    scrollEl?.addEventListener('scroll', handleReposition, { passive: true })

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleReposition)
      window.removeEventListener('scroll', handleReposition)
      scrollEl?.removeEventListener('scroll', handleReposition)
    }
  }, [selectedIndex, env, computePanelLayout])

  // Dismiss info panel on outside click or Escape key
  useEffect(() => {
    if (selectedIndex === null) return undefined

    const handlePointerDown = (e) => {
      const target = e.target
      if (!(target instanceof Node)) return
      if (panelRef.current?.contains(target)) return
      if (tileButtonRefs.current.some((btn) => btn && btn.contains(target))) return
      setSelectedIndex(null)
      setPanelPos(null)
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        const prevIdx = selectedIndex
        setSelectedIndex(null)
        setPanelPos(null)
        tileButtonRefs.current[prevIdx]?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown, { capture: true })
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown, { capture: true })
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedIndex])

  const updateHoverAtIndex = useCallback(
    (idx) => {
      if (!canHover || idx === null) {
        setHoveredInfo(null)
        return
      }
      const slot = slotRefs.current[idx]
      const archY = getArchY(idx, TECH_STACK.length, archHeight)
      const trackPadTop = isMobile ? 16 : window.innerWidth >= 640 ? 56 : 48
      const x = slot ? slot.offsetLeft + slot.offsetWidth / 2 : idx * stepWidth + tileSize / 2
      const y = trackPadTop + archY + activeLift - 18
      setHoveredInfo((prev) =>
        prev && prev.index === idx && prev.x === x && prev.y === y ? prev : { index: idx, x, y }
      )
    },
    [canHover, isMobile, archHeight, activeLift, stepWidth, tileSize]
  )

  const handleTrackPointerMove = (e) => {
    if (!canHover || e.pointerType === 'touch') return
    let nearestIdx = null
    let nearestDist = Infinity
    for (let i = 0; i < TECH_STACK.length; i++) {
      const slot = slotRefs.current[i]
      if (!slot) continue
      const rect = slot.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const d = Math.abs(e.clientX - cx)
      if (d < nearestDist) {
        nearestDist = d
        nearestIdx = i
      }
    }
    if (nearestIdx !== null && nearestDist <= tileSize * 0.95) {
      updateHoverAtIndex(nearestIdx)
    }
  }

  const handleTileSelect = (idx) => {
    if (selectedIndex === idx) {
      setSelectedIndex(null)
      setPanelPos(null)
      return
    }
    setSelectedIndex(idx)
    setPanelPos(computePanelLayout(idx))
    tileButtonRefs.current[idx]?.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'nearest',
    })
  }

  const handleTileKeyDown = (e, idx) => {
    const last = TECH_STACK.length - 1
    let targetIdx = null

    if (e.key === 'ArrowRight') {
      targetIdx = idx === last ? 0 : idx + 1
    } else if (e.key === 'ArrowLeft') {
      targetIdx = idx === 0 ? last : idx - 1
    } else if (e.key === 'Home') {
      targetIdx = 0
    } else if (e.key === 'End') {
      targetIdx = last
    }

    if (targetIdx !== null) {
      e.preventDefault()
      const nextBtn = tileButtonRefs.current[targetIdx]
      if (nextBtn) {
        nextBtn.focus()
        nextBtn.scrollIntoView({
          behavior: shouldReduceMotion ? 'auto' : 'smooth',
          block: 'nearest',
          inline: 'nearest',
        })
      }
    }
  }

  const idleShouldFloat =
    isInView &&
    !shouldReduceMotion &&
    !lowPerf &&
    entranceDone &&
    hoveredIndex === null &&
    selectedIndex === null

  const showFloatingTooltip =
    canHover &&
    hoveredIndex !== null &&
    hoveredIndex !== selectedIndex &&
    hoveredInfo !== null

  const selectedTech = selectedIndex !== null ? TECH_STACK[selectedIndex] : null

  // Mobile 2-row geometry: exact 7 + 6 split preserving item order with zero horizontal scroll
  const mobileGap = env.containerWidth >= 380 ? 8 : env.containerWidth >= 340 ? 6 : 5
  const mobileTile = Math.floor(
    Math.min(54, Math.max(35, (env.containerWidth - mobileGap * 6) / 7))
  )
  const mobileLogoPx = Math.round(mobileTile * 0.56)
  const mobileRows = [TECH_STACK.slice(0, 7), TECH_STACK.slice(7)]

  return (
    <div ref={dockFrameRef} className="relative w-full select-none">
      {isMobile ? (
        <div
          role="toolbar"
          aria-label="Technologies dock"
          className="flex flex-col items-center pt-3 pb-2"
          style={{ rowGap: mobileGap + 2 }}
        >
          {mobileRows.map((row, rowIdx) => (
            <div
              key={rowIdx}
              className="flex items-center justify-center"
              style={{ columnGap: mobileGap }}
            >
              {row.map((tech, itemIdx) => {
                const idx = rowIdx === 0 ? itemIdx : 7 + itemIdx
                const isSelected = selectedIndex === idx
                const useEntranceAnim = !skipEntrance && !shouldReduceMotion

                return (
                  <motion.div
                    key={tech.id}
                    initial={
                      useEntranceAnim ? { y: 10, opacity: 0, scale: 0.92 } : false
                    }
                    animate={
                      !useEntranceAnim || entranceStarted
                        ? { y: 0, opacity: 1, scale: 1 }
                        : { y: 10, opacity: 0, scale: 0.92 }
                    }
                    transition={
                      useEntranceAnim
                        ? {
                            type: 'spring',
                            stiffness: 260,
                            damping: 22,
                            delay: entranceStarted ? idx * 0.025 : 0,
                          }
                        : { duration: 0 }
                    }
                    onAnimationComplete={() => {
                      if (idx === TECH_STACK.length - 1 && entranceStarted && !entranceDone) {
                        setEntranceDone(true)
                      }
                    }}
                    style={{ width: mobileTile, height: mobileTile }}
                    className="shrink-0"
                  >
                    <button
                      ref={(el) => {
                        tileButtonRefs.current[idx] = el
                      }}
                      type="button"
                      aria-label={tech.name}
                      aria-expanded={isSelected}
                      aria-controls={isSelected ? panelId : undefined}
                      onClick={() => handleTileSelect(idx)}
                      onKeyDown={(e) => handleTileKeyDown(e, idx)}
                      style={{ width: mobileTile, height: mobileTile }}
                      className={`relative flex items-center justify-center rounded-[12px] border cursor-pointer transition-colors duration-200 focus-visible:!outline focus-visible:!outline-1 focus-visible:!outline-[var(--text-primary)] focus-visible:!outline-offset-2 ${
                        isSelected
                          ? 'bg-[var(--surface-card)] border-[var(--border-hover)]'
                          : 'bg-[var(--surface-card-pure)] border-[var(--border-subtle)]'
                      }`}
                    >
                      <span
                        style={{ width: mobileLogoPx, height: mobileLogoPx }}
                        className="inline-flex items-center justify-center shrink-0"
                      >
                        <TechLogo
                          tech={tech}
                          active={isSelected}
                          isDark={isDark}
                          className="w-full h-full"
                        />
                      </span>
                    </button>
                  </motion.div>
                )
              })}
            </div>
          ))}
        </div>
      ) : (
        /* Tablet & Desktop: Scrollable wrapper when narrower than dock; centered curved dock on desktop */
        <div
          ref={scrollContainerRef}
          style={
            horizontalOverflowNeeded
              ? {
                  maskImage:
                    'linear-gradient(to right, transparent 0px, black 26px, black calc(100% - 26px), transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to right, transparent 0px, black 26px, black calc(100% - 26px), transparent 100%)',
                }
              : undefined
          }
          className={`relative w-full ${
            horizontalOverflowNeeded
              ? 'overflow-x-auto no-scrollbar touch-pan-y'
              : 'overflow-visible'
          }`}
        >
          <div
            className={`flex items-end ${
              horizontalOverflowNeeded ? 'justify-start px-7 min-w-max' : 'justify-center px-6'
            } pt-8 pb-7 sm:pt-10 sm:pb-8`}
          >
            {/* Dock track with subtle collective idle float */}
            <motion.div
              ref={dockTrackRef}
              role="toolbar"
              aria-label="Technologies dock"
              onPointerMove={handleTrackPointerMove}
              onPointerLeave={() => canHover && setHoveredInfo(null)}
              animate={idleShouldFloat ? { y: [0, -3.5, 0] } : { y: 0 }}
              transition={
                idleShouldFloat
                  ? { duration: 5.6, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.28, ease: 'easeOut' }
              }
              className="relative flex items-end pt-12 sm:pt-14"
            >
              {/* Single smooth floating tooltip above active hovered icon */}
              <AnimatePresence>
                {showFloatingTooltip && (
                  <motion.div
                    key="dock-tooltip"
                    role="tooltip"
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1, x: hoveredInfo.x, y: hoveredInfo.y }
                        : { opacity: 0, scale: 0.92, x: hoveredInfo.x, y: hoveredInfo.y + 6 }
                    }
                    animate={{
                      opacity: 1,
                      scale: 1,
                      x: hoveredInfo.x,
                      y: hoveredInfo.y,
                    }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.94, y: hoveredInfo.y + 4 }
                    }
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.12 }
                        : {
                            x: { type: 'spring', stiffness: 420, damping: 32, mass: 0.7 },
                            y: { type: 'spring', stiffness: 420, damping: 32, mass: 0.7 },
                            opacity: { duration: 0.16, ease: 'easeOut' },
                            scale: { duration: 0.18, ease: [0.16, 1, 0.3, 1] },
                          }
                    }
                    style={{ left: 0, top: 0 }}
                    className="pointer-events-none absolute z-50"
                  >
                    <div className="-translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card-pure)] px-2.5 py-1 text-xs font-medium tracking-tight text-[var(--text-primary)]">
                      {TECH_STACK[hoveredIndex].name}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {TECH_STACK.map((tech, idx) => {
                const isHovered = canHover && hoveredIndex === idx
                const isSelected = selectedIndex === idx
                const isActive = isHovered || isSelected

                const archY = getArchY(idx, TECH_STACK.length, archHeight)
                const spreadX = getNeighborSpreadX(idx, focusIndex, isMobile)
                const tileY = isActive ? archY + activeLift : archY
                const tileScale = isActive ? activeScale : 1

                const distFromCenter = Math.abs(idx - (TECH_STACK.length - 1) / 2)
                const restingZ = Math.round(25 - distFromCenter)
                const tileZ = isHovered ? 45 : isSelected ? 40 : restingZ

                const enterFromX = idx % 2 === 0 ? -42 : 42
                const useEntranceAnim = !skipEntrance && !shouldReduceMotion

                return (
                  <div
                    key={tech.id}
                    ref={(el) => {
                      slotRefs.current[idx] = el
                    }}
                    style={{
                      width: tileSize,
                      height: tileSize,
                      marginLeft: idx === 0 ? 0 : -overlap,
                      zIndex: tileZ,
                    }}
                    className="relative shrink-0"
                  >
                    {/* Layer 1: One-time alternating entrance animation */}
                    <motion.div
                      initial={
                        useEntranceAnim
                          ? { x: enterFromX, y: 14, opacity: 0, scale: 0.88 }
                          : false
                      }
                      animate={
                        !useEntranceAnim || entranceStarted
                          ? { x: 0, y: 0, opacity: 1, scale: 1 }
                          : { x: enterFromX, y: 14, opacity: 0, scale: 0.88 }
                      }
                      transition={
                        useEntranceAnim
                          ? {
                              type: 'spring',
                              stiffness: 240,
                              damping: 22,
                              mass: 0.85,
                              delay: entranceStarted ? idx * 0.032 : 0,
                            }
                          : { duration: 0 }
                      }
                      onAnimationComplete={() => {
                        if (idx === TECH_STACK.length - 1 && entranceStarted && !entranceDone) {
                          setEntranceDone(true)
                        }
                      }}
                      className="w-full h-full"
                    >
                      {/* Layer 2: Continuous curved arch, hover magnification, and neighbor displacement */}
                      <motion.div
                        animate={{
                          x: spreadX,
                          y: tileY,
                          scale: tileScale,
                        }}
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : isActive
                              ? { type: 'spring', stiffness: 320, damping: 26, mass: 0.8 }
                              : { type: 'spring', stiffness: 260, damping: 21, mass: 0.85 }
                        }
                        style={{ transformOrigin: 'center bottom' }}
                        className="w-full h-full"
                      >
                        <button
                          ref={(el) => {
                            tileButtonRefs.current[idx] = el
                          }}
                          type="button"
                          aria-label={tech.name}
                          aria-expanded={isSelected}
                          aria-controls={isSelected ? panelId : undefined}
                          onClick={() => handleTileSelect(idx)}
                          onKeyDown={(e) => handleTileKeyDown(e, idx)}
                          style={{
                            minInlineSize: tileSize,
                            minBlockSize: tileSize,
                          }}
                          className={`relative flex items-center justify-center w-full h-full rounded-[16px] border cursor-pointer transition-colors duration-300 ease-out focus-visible:!outline focus-visible:!outline-1 focus-visible:!outline-[var(--text-primary)] focus-visible:!outline-offset-2 ${
                            isActive
                              ? 'bg-[var(--surface-card)] border-[var(--border-hover)]'
                              : 'bg-[var(--surface-card-pure)] border-[var(--border-subtle)]'
                          }`}
                        >
                          <TechLogo
                            tech={tech}
                            active={isActive}
                            isDark={isDark}
                            className={
                              isTablet ? 'w-[35px] h-[35px]' : 'w-[39px] h-[39px]'
                            }
                          />
                        </button>
                      </motion.div>
                    </motion.div>
                  </div>
                )
              })}
            </motion.div>
          </div>
        </div>
      )}

      {/* Portal-mounted floating technology info panel (never clipped by overflow containers) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedTech && panelPos && (
              <div className="pointer-events-none fixed inset-0 z-50">
                <motion.div
                  ref={panelRef}
                  id={panelId}
                  role="region"
                  aria-label={`${selectedTech.name} details`}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1, x: panelPos.left, y: panelPos.top }
                      : {
                          opacity: 0,
                          scale: 0.9,
                          x: panelPos.left,
                          y: panelPos.top + (panelPos.placement === 'above' ? 8 : -8),
                        }
                  }
                  animate={{
                    opacity: 1,
                    scale: 1,
                    x: panelPos.left,
                    y: panelPos.top,
                  }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 0.92,
                          x: panelPos.left,
                          y: panelPos.top + (panelPos.placement === 'above' ? 6 : -6),
                        }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.1 }
                      : { duration: 0.24, ease: [0.16, 1, 0.3, 1] }
                  }
                  style={{
                    top: 0,
                    left: 0,
                    transformOrigin:
                      panelPos.placement === 'above' ? '50% 100%' : '50% 0%',
                  }}
                  className="pointer-events-auto fixed w-max max-w-[min(calc(100vw-32px),300px)] rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card-pure)] px-4 py-3"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card-pure)]">
                      <TechLogo tech={selectedTech} active={true} isDark={isDark} className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold tracking-tight text-[var(--text-primary)]">
                        {selectedTech.name}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {selectedTech.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  )
}
