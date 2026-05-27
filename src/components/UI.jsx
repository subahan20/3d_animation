import React, { useEffect, useRef } from 'react'
import { scroll } from '@animation/scrollManager'
import gsap from 'gsap'

export default function UI({ onOpenEnquiry }) {
  const roomLabelRef = useRef(null)
  const floorDotRef = useRef(null)
  const blueprintPathRef = useRef(null)
  const floorModalRef = useRef(null)

  // Architectural blueprint dimensions and coordinates for active dot panning
  // Line path length is exactly 160 units (M 10 50 L 50 50 L 50 15 L 90 15 L 90 85 L 130 85)
  const totalPathLength = 160

  useEffect(() => {
    let rafId
    let currentActiveRoom = -1

    const tick = () => {
      const progress = scroll.smooth

      // ==========================================
      // 1. DYNAMIC ROOM LABEL TRANSITIONS
      // ==========================================
      let roomLabel = 'ROOM 01 // LOBBY SANCTUARY'
      let activeRoomIndex = 0

      if (progress < 0.30) {
        roomLabel = 'ROOM 01 // LOBBY SANCTUARY'
        activeRoomIndex = 0
      } else if (progress < 0.60) {
        roomLabel = 'ROOM 02 // CALACATTA VIOLA FIREPLACE'
        activeRoomIndex = 1
      } else if (progress < 0.82) {
        roomLabel = 'ROOM 03 // WASHBASIN VANITY'
        activeRoomIndex = 2
      } else {
        roomLabel = 'ROOM 04 // SYMMETRICAL EXIT PORTAL'
        activeRoomIndex = 3
      }

      if (activeRoomIndex !== currentActiveRoom) {
        currentActiveRoom = activeRoomIndex
        // Trigger a gorgeous, minimal text-flip spring animation using GSAP
        if (roomLabelRef.current) {
          gsap.fromTo(roomLabelRef.current, 
            { y: 15, opacity: 0 },
            { y: 0, opacity: 0.6, duration: 0.6, ease: 'power2.out' }
          )
          roomLabelRef.current.innerText = roomLabel
        }
      }

      // ==========================================
      // 2. PROGRESSIVE SVG BLUEPRINT PATH DRAWING
      // ==========================================
      if (blueprintPathRef.current) {
        // Line-drawing animation based on scroll progress
        const offset = totalPathLength - (progress * totalPathLength)
        blueprintPathRef.current.style.strokeDashoffset = offset
      }

      // Calculate exact X and Y coordinates for the coordinate tracker dot
      if (floorDotRef.current) {
        let x = 10
        let y = 50

        if (progress < 0.25) {
          // Segment 1 (Lobby): Horizontal line (10, 50) -> (50, 50)
          const f = progress / 0.25
          x = 10 + f * 40
          y = 50
        } else if (progress < 0.55) {
          // Segment 2 (Fireplace): Vertical line (50, 50) -> (50, 15)
          const f = (progress - 0.25) / 0.30
          x = 50
          y = 50 - f * 35
        } else if (progress < 0.80) {
          // Segment 3 (Vanity): Vertical-Horizontal line (50, 15) -> (90, 15) -> (90, 85)
          const f = (progress - 0.55) / 0.25
          if (f < 0.5) {
            x = 50 + (f * 2) * 40
            y = 15
          } else {
            x = 90
            y = 15 + ((f - 0.5) * 2) * 70
          }
        } else {
          // Segment 4 (Portal): Horizontal line (90, 85) -> (130, 85)
          const f = (progress - 0.80) / 0.20
          x = 90 + f * 40
          y = 85
        }

        floorDotRef.current.setAttribute('cx', x)
        floorDotRef.current.setAttribute('cy', y)
      }

      // ==========================================
      // 3. END-SCREEN FLOORS POPUP CONTROL
      // ==========================================
      if (floorModalRef.current) {
        if (progress > 0.94) {
          floorModalRef.current.style.opacity = '1'
          floorModalRef.current.style.transform = 'translate3d(-50%, 0, 0) scale(1)'
          floorModalRef.current.style.pointerEvents = 'auto'
        } else {
          floorModalRef.current.style.opacity = '0'
          floorModalRef.current.style.transform = 'translate3d(-50%, 25px, 0) scale(0.96)'
          floorModalRef.current.style.pointerEvents = 'none'
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    tick()

    return () => {
      cancelAnimationFrame(rafId)
    }
  }, [])

  // Navigation handlers
  const handleScrollToTop = () => {
    gsap.to(scroll, {
      raw: 0,
      duration: 1.8,
      ease: 'power3.inOut'
    })
  }

  const handleNextFloor = () => {
    // Show a beautiful luxury golden shutter swipe
    const shutter = document.createElement('div')
    shutter.style.position = 'fixed'
    shutter.style.inset = 0
    shutter.style.zIndex = 9999
    shutter.style.background = '#0d0b09'
    shutter.style.transform = 'scaleY(0)'
    shutter.style.transformOrigin = 'bottom'
    shutter.style.transition = 'transform 0.8s cubic-bezier(0.85, 0, 0.15, 1)'
    document.body.appendChild(shutter)

    // Trigger golden shutter sequence
    setTimeout(() => {
      shutter.style.transform = 'scaleY(1)'
    }, 50)

    setTimeout(() => {
      // Shutter closed: reset scroll to Lobby smoothly and alert user
      scroll.raw = 0
      scroll.smooth = 0
      alert('Floor 02 / Sanctuary Collections Loading...')
      shutter.style.transformOrigin = 'top'
      shutter.style.transform = 'scaleY(0)'
      setTimeout(() => shutter.remove(), 800)
    }, 900)
  }

  return (
    <>
      <div 
        className="ui-overlay"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 20,
          pointerEvents: 'none', // Allow clicking through to ThreeJS/Hotspots
          padding: 0,
          boxSizing: 'border-box'
        }}
      >
        {/* Full-Width Glassmorphic Header Navigation (Flush with Top Edge) */}
        <header 
          style={{
            width: '100%',
            display: 'grid',
            gridTemplateColumns: '1fr auto 1fr',
            alignItems: 'center',
            pointerEvents: 'auto',
            background: 'rgba(18, 14, 11, 0.55)',
            backdropFilter: 'blur(24px) saturate(120%)',
            borderBottom: '1px solid rgba(240, 232, 216, 0.09)',
            padding: '1.3rem 4.5rem',
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.35)',
            boxSizing: 'border-box'
          }}
        >
          {/* Logo */}
          <div 
            onClick={onOpenEnquiry}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.2rem',
              fontWeight: 400,
              letterSpacing: '0.2em',
              color: 'var(--color-travertine)',
              textTransform: 'uppercase',
              cursor: 'none',
              transition: 'opacity 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.opacity = 0.75}
            onMouseLeave={(e) => e.target.style.opacity = 1}
          >
            ICI GALLERY
          </div>

          {/* Center: Title */}
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--color-linen)',
              opacity: 0.8,
              fontWeight: 300,
              cursor: 'none'
            }}
          >
            Galleries
          </div>
          
          {/* Right Links */}
          <nav 
            style={{
              justifySelf: 'end',
              display: 'flex',
              gap: '2.2rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--color-linen)',
              fontWeight: 300
            }}
          >
            {['Explore', 'Societies', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                style={{
                  color: 'inherit',
                  textDecoration: 'none',
                  transition: 'color 0.4s ease, opacity 0.3s ease',
                  cursor: 'none',
                  opacity: 0.8
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = 'var(--color-brass)'
                  e.target.style.opacity = 1
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = 'inherit'
                  e.target.style.opacity = 0.8
                }}
              >
                {item}
              </a>
            ))}
          </nav>
        </header>

        {/* Dynamic Architectural Room Labels */}
        <div 
          ref={roomLabelRef} 
          style={{
            position: 'absolute',
            left: '4.5rem',
            bottom: '4.5rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            letterSpacing: '0.15em',
            color: 'var(--color-travertine)',
            opacity: 0.6,
            textTransform: 'uppercase',
            pointerEvents: 'none'
          }}
        />


        </div>

    </>
  )
}
