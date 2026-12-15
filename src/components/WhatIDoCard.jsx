import React from 'react'
import { motion } from 'motion/react'
import FlipCard from './FlipCard'
import { CardFrontContent, CardBackContent } from './WhatIDoArtwork'

/**
 * Playing-card wrapper for WHAT I DO:
 * - Desktop: positioned inside the 4-card symmetrical 3D fan with shuffle entrance,
 *   coordinated deck spread, individual hover lift/tilt, and single-card flip zoom.
 * - Mobile/Tablet: clean horizontally scrollable snap-card item.
 */
export default function WhatIDoCard({
  card,
  index,
  layout = 'desktop',
  phase = 'ready',
  isDeckHovered = false,
  hoveredIndex = null,
  isFlipped = false,
  isCompactDesktop = false,
  shouldReduceMotion = false,
  cardRef,
  onSelectFlip,
  onHoverChange,
}) {
  const isHovered = hoveredIndex === index

  const frontContent = <CardFrontContent card={card} />
  const backContent = <CardBackContent card={card} />

  if (layout === 'mobile') {
    return (
      <div
        ref={cardRef}
        role="group"
        aria-roledescription="slide"
        aria-label={`${index + 1} of 4: ${card.title}`}
        style={{ zIndex: isFlipped ? 40 : 10 + index }}
        className="relative shrink-0 snap-center w-[232px] sm:w-[250px] aspect-[5/7]"
      >
        <motion.div
          animate={{
            scale: !shouldReduceMotion && isFlipped ? 1.04 : 1,
          }}
          transition={
            shouldReduceMotion
              ? { duration: 0.15 }
              : { type: 'spring', stiffness: 185, damping: 22 }
          }
          className="w-full h-full"
        >
          <FlipCard
            front={frontContent}
            back={backContent}
            axis="y"
            flipped={isFlipped}
            onFlipChange={() => onSelectFlip(card.id)}
            flipOnClick
            draggable
            dragDistance={0}
            tilt={false}
            glare
            glareOpacity={0.2}
            hoverScale={1}
            perspective={1200}
            stiffness={180}
            damping={22}
            radius={16}
            background="var(--surface-playing-card)"
            color="var(--text-primary)"
            shadow
            shadowColor="#000000"
            shadowOpacity={0.5}
            ariaLabel={`${card.title} — ${card.subtitle}. ${
              isFlipped ? card.description : ''
            }`}
          />
        </motion.div>
      </div>
    )
  }

  // Desktop symmetrical fan coordinates
  const spreadStep = isCompactDesktop ? 184 : 210
  const centerOffset = index - 1.5
  const baseX = centerOffset * spreadStep
  const baseY = Math.abs(centerOffset) > 1 ? 26 : 4
  const baseRotate = centerOffset * 6 // -9, -3, +3, +9 deg

  // Compute interactive target when deck is ready
  let targetX = baseX
  let targetY = baseY
  let targetRotate = baseRotate
  let targetScale = 1
  let targetZ = 10 + index * 10

  if (phase === 'waiting') {
    targetX = 0
    targetY = (1.5 - index) * 2
    targetRotate = centerOffset * 1.4
    targetZ = 10 + index
  } else if (phase === 'shuffle') {
    const dir = index % 2 === 0 ? -1 : 1
    targetX = [0, dir * 42, -dir * 30, 0]
    targetY = [0, -8, 4, (1.5 - index) * 2]
    targetRotate = [0, dir * 7, -dir * 5, centerOffset * 1.2]
    targetZ = 10 + ((index + 2) % 4)
  } else {
    if (isDeckHovered && !isFlipped) {
      targetX = baseX * 1.13
      targetRotate = baseRotate * 1.14
    }

    if (hoveredIndex !== null && !isFlipped) {
      if (isHovered) {
        targetY = baseY - 22
        targetRotate = baseRotate * 0.35
        targetZ = 50
      } else {
        const pushDir = Math.sign(index - hoveredIndex)
        targetX += pushDir * 14
      }
    }

    if (isFlipped) {
      targetY = -16
      targetRotate = 0
      targetScale = 1.08
      targetZ = 60
    }
  }

  const transition = (() => {
    if (shouldReduceMotion) {
      return { duration: 0.18 }
    }
    if (phase === 'shuffle') {
      return {
        duration: 0.48,
        times: [0, 0.36, 0.72, 1],
        ease: 'easeInOut',
      }
    }
    if (phase === 'deal') {
      return {
        type: 'spring',
        stiffness: 155,
        damping: 20,
        mass: 0.9,
        delay: index * 0.085,
      }
    }
    return {
      type: 'spring',
      stiffness: 200,
      damping: 23,
    }
  })()

  return (
    <motion.div
      ref={cardRef}
      initial={false}
      animate={{
        opacity: phase === 'waiting' && !shouldReduceMotion ? 0 : 1,
        x: targetX,
        y: targetY,
        rotate: targetRotate,
        scale: targetScale,
      }}
      transition={transition}
      style={{
        zIndex: targetZ,
        transformOrigin: 'center bottom',
      }}
      className="absolute w-[236px] xl:w-[256px] aspect-[5/7]"
    >
      <FlipCard
        front={frontContent}
        back={backContent}
        axis="y"
        flipped={isFlipped}
        onFlipChange={() => onSelectFlip(card.id)}
        onHoverChange={(hovering) => onHoverChange(hovering ? index : null)}
        flipOnClick
        draggable
        dragDistance={0}
        tilt
        tiltMax={10}
        glare
        glareOpacity={0.22}
        hoverScale={isFlipped ? 1.01 : 1.03}
        perspective={1250}
        stiffness={180}
        damping={22}
        radius={16}
        background="#070707"
        color="#FFFFFF"
        shadow
        shadowColor="#000000"
        shadowOpacity={0.55}
        ariaLabel={`${card.title} — ${card.subtitle}. ${
          isFlipped ? card.description : ''
        }`}
      />
    </motion.div>
  )
}
