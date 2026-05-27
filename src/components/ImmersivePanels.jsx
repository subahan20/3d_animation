import React, { useEffect, useRef, useState } from 'react'
import { scroll } from '@animation/scrollManager'

export default function ImmersivePanels() {
  const containerRef = useRef(null)
  const trackRef = useRef(null)
  
  // Reference links for our 4 beautiful 8K high-definition room renders
  const panelsData = [
    { 
      id: 'lobby', 
      title: 'The Lobby Sanctuary', 
      src: '/images/room1_lobby.png', 
      hotspot: { x: '45%', y: '58%', label: 'Bleached Oak Slats', desc: 'Crafted vertical wall slats aligned to partition the sanctuary.' }
    },
    { 
      id: 'fireplace', 
      title: 'Calacatta Viola Fireplace', 
      src: '/images/room2_fireplace.png', 
      hotspot: { x: '35%', y: '62%', label: 'Viola Fireplace Block', desc: 'A monumental Calacatta block with rust and viola sediment veins.' }
    },
    { 
      id: 'vanity', 
      title: 'Marble Washbasin Vanity', 
      src: '/images/room2_vanity.png', 
      hotspot: { x: '68%', y: '48%', label: 'Fluted Travertine Vanity', desc: 'Double vanity carved from beige sedimentary stone.' }
    },
    { 
      id: 'portal', 
      title: 'Symmetrical Exit Portal', 
      src: '/images/room3_portal.png', 
      hotspot: { x: '50%', y: '78%', label: 'Monumental Archway', desc: 'A towering double-height portal door framed in viola trims.' }
    }
  ]

  const panelRefs = useRef([])
  const sliderRef = useRef(null)
  const [sliderPos, setSliderPos] = useState(50) // Slider position in percentage [0 to 100]
  const [activeHotspot, setActiveHotspot] = useState(null)
  const isDragging = useRef(false)

  // Smooth lerp mouse tracking refs
  const targetMouseX = useRef(0)
  const targetMouseY = useRef(0)
  const currentMouseX = useRef(0)
  const currentMouseY = useRef(0)

  useEffect(() => {
    // 1. HIGH-PERFORMANCE ANIMATION LOOP
    let rafId

    const updateTransitions = () => {
      const progress = scroll.smooth // Smooth scroll progress [0 to 1]
      
      // Calculate active horizontal translation in viewport width units (vw)
      // Since progress goes [0 to 1] and there are 4 slides, we translate [0 to -300vw]
      const totalSlides = panelsData.length
      const trackX = -progress * (totalSlides - 1) * 100

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${trackX}vw, 0, 0)`
      }

      // Smoothly lerp mouse coordinates for organic, floating 3D tilt physics
      currentMouseX.current += (targetMouseX.current - currentMouseX.current) * 0.08
      currentMouseY.current += (targetMouseY.current - currentMouseY.current) * 0.08

      // Apply parallax slide shift & 3D tilt to images inside panels
      panelRefs.current.forEach((el, index) => {
        if (!el) return
        
        // Relative horizontal offset of this specific panel from screen viewport center
        const relativeOffset = progress * 300 - index * 100

        // Performance guard: Only render transforms if the panel is currently visible in viewport
        if (Math.abs(relativeOffset) < 120) {
          el.style.display = 'block'
          el.style.pointerEvents = 'auto'

          // Parallax shift: shifts the image inside the panel frame in the direction of scroll
          const parallaxX = relativeOffset * 0.28 // creates gorgeous window physical depth
          
          // 3D Tilt offsets
          const tiltX = currentMouseX.current * 25
          const tiltY = currentMouseY.current * 25
          const rotateY = currentMouseX.current * 7.5
          const rotateX = currentMouseY.current * -7.5

          // Apply transforms to both base daylit and sunset images
          const images = el.querySelectorAll('.panel-image')
          images.forEach(img => {
            if (img) {
              img.style.transform = `translate3d(${parallaxX}vw, 0, 0) translate3d(${tiltX}px, ${tiltY}px, 0) scale(1.1) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
            }
          })
        } else {
          el.style.display = 'none'
          el.style.pointerEvents = 'none'
        }
      })

      // Handle visibility of the draggable Split-Slider overlay (appears only in the final Arch Room)
      if (sliderRef.current) {
        if (progress >= 0.72) {
          const fadeVal = Math.min(1, (progress - 0.72) / 0.12)
          sliderRef.current.style.opacity = fadeVal
          sliderRef.current.style.pointerEvents = fadeVal > 0.5 ? 'auto' : 'none'
        } else {
          sliderRef.current.style.opacity = '0'
          sliderRef.current.style.pointerEvents = 'none'
        }
      }

      rafId = requestAnimationFrame(updateTransitions)
    }

    updateTransitions()

    // 2. MOUSE COORDINATES EVENT LISTENER
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e
      targetMouseX.current = (clientX / window.innerWidth) - 0.5
      targetMouseY.current = (clientY / window.innerHeight) - 0.5
    }

    window.addEventListener('mousemove', handleMouseMove)

    // 3. LAZY LOADING PRELOAD
    panelRefs.current.forEach((el, index) => {
      if (!el) return
      const images = el.querySelectorAll('.panel-image')
      images.forEach(img => {
        if (img && img.dataset.src) {
          img.src = img.dataset.src
          img.removeAttribute('data-src')
        }
      })
    })

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  // ==========================================
  // 🎛️ DRAG HANDLERS FOR SCREEN SPLIT WIPE
  // ==========================================
  const handleDragStart = (e) => {
    isDragging.current = true
    document.body.style.userSelect = 'none'
  }

  const handleDragMove = (e) => {
    if (!isDragging.current) return
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const percentage = Math.max(0, Math.min(100, (clientX / window.innerWidth) * 100))
    setSliderPos(percentage)
  }

  const handleDragEnd = () => {
    isDragging.current = false
    document.body.style.userSelect = 'auto'
  }

  useEffect(() => {
    window.addEventListener('mousemove', handleDragMove)
    window.addEventListener('mouseup', handleDragEnd)
    window.addEventListener('touchmove', handleDragMove)
    window.addEventListener('touchend', handleDragEnd)

    return () => {
      window.removeEventListener('mousemove', handleDragMove)
      window.removeEventListener('mouseup', handleDragEnd)
      window.removeEventListener('touchmove', handleDragMove)
      window.removeEventListener('touchend', handleDragEnd)
    }
  }, [])

  return (
    <div 
      ref={containerRef}
      className="immersive-panels-container"
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        overflow: 'hidden',
        pointerEvents: 'auto',
        perspective: 1200,
        transformStyle: 'preserve-3d',
        background: '#0d0b09'
      }}
    >
      {/* 🚀 HORIZONTAL FLEX CONTAINER STRIP */}
      <div
        ref={trackRef}
        className="horizontal-slides-track"
        style={{
          display: 'flex',
          flexDirection: 'row',
          width: '400vw', // Spans 4 room viewports wide
          height: '100%',
          willChange: 'transform',
          transformStyle: 'preserve-3d'
        }}
      >
        {panelsData.map((panel, idx) => (
          <div
            key={panel.id}
            ref={el => panelRefs.current[idx] = el}
            className={`immersive-panel panel-${panel.id}`}
            style={{
              width: '100vw', // Each panel occupies exactly one viewport width
              height: '100%',
              position: 'relative',
              overflow: 'hidden',
              transformStyle: 'preserve-3d',
              backfaceVisibility: 'hidden'
            }}
          >
            {/* Base Daylit Image Layer */}
            <img
              data-src={panel.src}
              alt={panel.title}
              className="panel-image"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                willChange: 'transform',
                transformStyle: 'preserve-3d',
                position: 'absolute',
                inset: 0
              }}
            />

            {/* Overlapping Sunset/Twilight Grade Layer (Portal Room Only) */}
            {panel.id === 'portal' && (
              <img
                data-src={panel.src}
                alt={`${panel.title} Sunset`}
                className="panel-image twilight-image"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  willChange: 'transform',
                  transformStyle: 'preserve-3d',
                  position: 'absolute',
                  inset: 0,
                  // Dramatic Sunset Filter: shifts color values to a warm, cozy deep-gold/sepia twilight
                  filter: 'brightness(0.38) contrast(1.18) sepia(0.48) saturate(1.7) hue-rotate(-12deg)',
                  clipPath: `inset(0 0 0 ${sliderPos}%)`,
                  transition: 'clip-path 0.05s linear'
                }}
              />
            )}

            {/* ==========================================
                📍 PULSATING INTERACTIVE 3D HOTSPOT TARGET
                ========================================== */}
            <div
              style={{
                position: 'absolute',
                left: panel.hotspot.x,
                top: panel.hotspot.y,
                transform: 'translate(-50%, -50%)',
                zIndex: 10,
                display: 'flex',
                alignItems: 'center',
                cursor: 'none',
                pointerEvents: 'auto'
              }}
              onMouseEnter={() => setActiveHotspot(panel.id)}
              onMouseLeave={() => setActiveHotspot(null)}
            >
              {/* Pulsating Center ring */}
              <div
                style={{
                  position: 'relative',
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  background: 'rgba(201, 169, 110, 0.4)',
                  border: '1px solid var(--color-brass)',
                  boxShadow: '0 0 10px rgba(201, 169, 110, 0.6)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  animation: 'pulse 1.8s infinite ease-in-out'
                }}
              >
                <div
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: 'var(--color-travertine)'
                  }}
                />
              </div>

              {/* Hotspot details card popup */}
              <div
                style={{
                  position: 'absolute',
                  left: '2.2rem',
                  background: 'rgba(18, 14, 11, 0.72)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(201, 169, 110, 0.22)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                  padding: '1.2rem 1.6rem',
                  borderRadius: '2px',
                  width: '230px',
                  opacity: activeHotspot === panel.id ? 1 : 0,
                  transform: `translate3d(0, ${activeHotspot === panel.id ? '0' : '8px'}, 0) scale(${activeHotspot === panel.id ? 1 : 0.96})`,
                  pointerEvents: 'none',
                  transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '0.85rem',
                    color: 'var(--color-travertine)',
                    letterSpacing: '0.1em',
                    marginBottom: '0.3rem',
                    textTransform: 'uppercase'
                  }}
                >
                  {panel.hotspot.label}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.58rem',
                    color: 'var(--color-linen)',
                    opacity: 0.5,
                    letterSpacing: '0.08em',
                    lineHeight: '1.4'
                  }}
                >
                  {panel.hotspot.desc}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ==========================================
          🎛️ INTERACTIVE SPLIT-SLIDER DRAG OVERLAY (Final Room 4)
          ========================================== */}
      <div
        ref={sliderRef}
        className="split-slider-overlay"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0,
          pointerEvents: 'none',
          zIndex: 8
        }}
      >
        {/* Split Divider Vertical Line */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${sliderPos}%`,
            width: '1px',
            background: 'rgba(201, 169, 110, 0.45)',
            boxShadow: '0 0 10px rgba(201, 169, 110, 0.55)',
            transform: 'translateX(-50%)',
            pointerEvents: 'none'
          }}
        />

        {/* Drag Capsule Button Handle */}
        <div
          onMouseDown={handleDragStart}
          onTouchStart={handleDragStart}
          style={{
            position: 'absolute',
            top: '52%',
            left: `${sliderPos}%`,
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'auto',
            background: 'var(--color-bg)',
            border: '1.2px solid var(--color-brass)',
            borderRadius: '24px',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.6)',
            padding: '0.62rem 1.4rem',
            cursor: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.2rem',
            minWidth: '100px',
            userSelect: 'none'
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.55rem',
              color: 'var(--color-travertine)',
              letterSpacing: '0.18em',
              fontWeight: 500
            }}
          >
            ← DRAG →
          </div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.45rem',
              color: 'var(--color-brass)',
              letterSpacing: '0.08em',
              opacity: 0.7,
              textTransform: 'uppercase',
              whiteSpace: 'nowrap'
            }}
          >
            Swipe Lighting
          </div>
        </div>
      </div>

      {/* Embedded keyframe pulse animation styles */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulse {
          0% { transform: scale(0.96); opacity: 0.7; }
          50% { transform: scale(1.12); opacity: 0.95; }
          100% { transform: scale(0.96); opacity: 0.7; }
        }
      `}} />
    </div>
  )
}
