import React, { useState, useEffect } from 'react'
import PersimmonWaft from './PersimmonWaft'

/**
 * Persistent portfolio-wide WebGL2 goldfish layer.
 * - Hidden and unmounted on mobile (< 768px) to avoid WebGL overhead.
 * - Mounted once across the portfolio on tablet/desktop so position never resets on scroll.
 * - Swims autonomously with zero cursor-following behaviour.
 */
export default function PortfolioGoldfish() {
  const [viewport, setViewport] = useState('mobile')

  useEffect(() => {
    const syncViewport = () => {
      const w = window.innerWidth
      if (w < 768) setViewport('mobile')
      else if (w < 1024) setViewport('tablet')
      else setViewport('desktop')
    }
    syncViewport()
    window.addEventListener('resize', syncViewport)
    return () => window.removeEventListener('resize', syncViewport)
  }, [])

  if (viewport === 'mobile') {
    return null
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[1] pointer-events-none select-none overflow-hidden"
    >
      <PersimmonWaft
        variant="oranda"
        background="transparent"
        bubbles={false}
        targetPx={viewport === 'tablet' ? 280 : 400}
        entranceDelay={1400}
        portfolioMode
        follow={true}
        eagerness={8}
        speed={3}
        roam={8}
        advanced={{ finSway: 172, cursorLight: 0 }}
        style={{ width: '100%', height: '100%', aspectRatio: 'auto' }}
      />
    </div>
  )
}
