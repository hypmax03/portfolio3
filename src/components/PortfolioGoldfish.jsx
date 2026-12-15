import React, { useState, useEffect } from 'react'
import PersimmonWaft from './PersimmonWaft'

/**
 * Persistent portfolio-wide WebGL2 goldfish layer.
 * - Completely disabled and unmounted on mobile (< 768px): no canvas, animation,
 *   event listeners, or reserved layout space.
 * - Mounted once across the portfolio on tablet/desktop so position never resets on scroll.
 * - Preserves desktop 400px oranda goldfish and smooth cursor-following behaviour.
 */
export default function PortfolioGoldfish() {
  const [viewportInfo, setViewportInfo] = useState({
    mounted: false,
    viewport: 'mobile',
    isCoarse: false,
  })

  useEffect(() => {
    const mqCoarse = window.matchMedia ? window.matchMedia('(pointer: coarse)') : null
    const syncViewport = () => {
      const w = window.innerWidth
      let viewport = 'desktop'
      if (w < 768) viewport = 'mobile'
      else if (w < 1024) viewport = 'tablet'

      setViewportInfo({
        mounted: true,
        viewport,
        isCoarse: Boolean(mqCoarse?.matches),
      })
    }
    syncViewport()
    window.addEventListener('resize', syncViewport)
    mqCoarse?.addEventListener?.('change', syncViewport)
    return () => {
      window.removeEventListener('resize', syncViewport)
      mqCoarse?.removeEventListener?.('change', syncViewport)
    }
  }, [])

  if (!viewportInfo.mounted || viewportInfo.viewport === 'mobile') {
    return null
  }

  const { viewport, isCoarse } = viewportInfo
  const targetPx = viewport === 'tablet' ? 280 : 400
  const allowFollow = viewport === 'tablet' ? !isCoarse : true

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[1] pointer-events-none select-none overflow-hidden"
    >
      <PersimmonWaft
        variant="oranda"
        background="transparent"
        bubbles={false}
        targetPx={targetPx}
        entranceDelay={1400}
        portfolioMode
        follow={allowFollow}
        eagerness={8}
        speed={3}
        roam={8}
        advanced={{ finSway: 172, cursorLight: 0 }}
        style={{ width: '100%', height: '100%', aspectRatio: 'auto' }}
      />
    </div>
  )
}
