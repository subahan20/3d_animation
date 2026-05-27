import React, { useEffect, useRef } from 'react'
import { scroll, startScrollLoop, stopScrollLoop } from '@animation/scrollManager'

export default function ScrollDriver() {
  const containerRef = useRef(null)

  useEffect(() => {
    // 1. Mount animation clock loop
    startScrollLoop()

    let touchStartY = 0

    // Virtual scroll handler: intercepts wheel notches and trackpad swipes
    const handleWheel = (e) => {
      // Prevent browser default native scroll jumps
      e.preventDefault()

      // Extremely dampened factor (0.00015 makes it very slow, fluid, and cinematic)
      const speedFactor = 0.00015
      const delta = e.deltaY * speedFactor

      // Increment raw scroll, keeping it bounded between [0 to 1]
      scroll.raw = Math.max(0, Math.min(1, scroll.raw + delta))
    }

    // Touch support for mobile devices
    const handleTouchStart = (e) => {
      touchStartY = e.touches[0].clientY
    }

    const handleTouchMove = (e) => {
      e.preventDefault()
      const touchY = e.touches[0].clientY
      const deltaY = touchStartY - touchY
      touchStartY = touchY

      const mobileSpeedFactor = 0.0006
      scroll.raw = Math.max(0, Math.min(1, scroll.raw + deltaY * mobileSpeedFactor))
    }

    // Add passive: false to allow e.preventDefault()
    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: false })

    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchmove', handleTouchMove)
      stopScrollLoop()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="scroll-driver"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10,
        pointerEvents: 'auto',
        visibility: 'hidden' // completely hides default native scrollbars
      }}
    />
  )
}
