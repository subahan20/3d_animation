import React from 'react'

export default function Vignette() {
  return (
    <div 
      className="vignette" 
      style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        width: '100%', 
        height: '100%', 
        pointerEvents: 'none',
        zIndex: 15,
        background: 'radial-gradient(circle, rgba(13, 11, 9, 0) 30%, rgba(13, 11, 9, 0.85) 100%)'
      }}
    />
  )
}
