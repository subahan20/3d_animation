import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const onMouseMove = (e) => {
      const { clientX, clientY } = e
      
      // Immediate position for the central dot
      gsap.set(dotRef.current, {
        x: clientX,
        y: clientY
      })
      
      // Smooth lag for the outer brass ring
      gsap.to(ringRef.current, {
        x: clientX,
        y: clientY,
        duration: 0.4,
        ease: 'power3.out'
      })
    }

    const onMouseDown = () => {
      gsap.to(ringRef.current, { scale: 0.6, duration: 0.2 })
      gsap.to(dotRef.current, { scale: 1.5, duration: 0.2 })
    }

    const onMouseUp = () => {
      gsap.to(ringRef.current, { scale: 1, duration: 0.2 })
      gsap.to(dotRef.current, { scale: 1, duration: 0.2 })
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mouseup', onMouseUp)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
    }
  }, [])

  return (
    <>
      {/* Outer Ring */}
      <div
        ref={ringRef}
        className="custom-cursor-ring"
        style={{
          position: 'fixed',
          top: -15,
          left: -15,
          width: 30,
          height: 30,
          borderRadius: '50%',
          border: '1px solid var(--color-brass)',
          pointerEvents: 'none',
          zIndex: 30,
          mixBlendMode: 'difference',
          transform: 'translate3d(0, 0, 0)',
          willChange: 'transform'
        }}
      />
      {/* Inner Dot */}
      <div
        ref={dotRef}
        className="custom-cursor-dot"
        style={{
          position: 'fixed',
          top: -3,
          left: -3,
          width: 6,
          height: 6,
          borderRadius: '50%',
          backgroundColor: 'var(--color-travertine)',
          pointerEvents: 'none',
          zIndex: 30,
          transform: 'translate3d(0, 0, 0)',
          willChange: 'transform'
        }}
      />
    </>
  )
}
