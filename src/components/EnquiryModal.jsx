import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function EnquiryModal({ isOpen, onClose }) {
  const overlayRef = useRef(null)
  const modalRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      gsap.to(overlayRef.current, {
        opacity: 1,
        pointerEvents: 'auto',
        duration: 0.5,
        ease: 'power2.out'
      })
      gsap.fromTo(modalRef.current, {
        y: 40,
        opacity: 0
      }, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        delay: 0.1
      })
    } else {
      gsap.to(modalRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.4,
        ease: 'power2.in'
      })
      gsap.to(overlayRef.current, {
        opacity: 0,
        pointerEvents: 'none',
        duration: 0.5,
        ease: 'power2.inOut'
      })
    }
  }, [isOpen])

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you. A gallery concierge will contact you shortly.')
    onClose()
  }

  return (
    <div
      ref={overlayRef}
      className="modal-overlay"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 25,
        background: 'rgba(13, 11, 9, 0.95)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: 0,
        pointerEvents: 'none',
        transition: 'backdrop-filter 0.5s ease'
      }}
    >
      <div
        ref={modalRef}
        className="modal-content"
        style={{
          width: '90%',
          maxWidth: '32rem',
          background: 'var(--color-warm-shadow)',
          border: '1px solid rgba(201, 169, 110, 0.2)',
          padding: '3rem',
          position: 'relative'
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.5rem',
            right: '1.5rem',
            background: 'none',
            border: 'none',
            color: 'var(--color-travertine)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            cursor: 'none'
          }}
          onMouseEnter={(e) => e.target.style.color = 'var(--color-brass)'}
          onMouseLeave={(e) => e.target.style.color = 'var(--color-travertine)'}
        >
          [ Close ]
        </button>

        <h2
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '2.5rem',
            fontWeight: 300,
            color: 'var(--color-travertine)',
            marginBottom: '1.5rem',
            letterSpacing: '0.02em'
          }}
        >
          Acquisition Enquiry
        </h2>
        
        <p
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '0.95rem',
            color: 'var(--color-linen)',
            opacity: 0.8,
            lineHeight: 1.5,
            marginBottom: '2rem'
          }}
        >
          Complete the form below. Our private concierge team will reach out within 24 hours to schedule a viewing or discussion.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label
              style={{
                display: 'block',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6rem',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                color: 'var(--color-brass)',
                marginBottom: '0.5rem'
              }}
            >
              Full Name
            </label>
            <input
              type="text"
              required
              style={{
                width: '100%',
                background: 'none',
                border: 'none',
                borderBottom: '1px solid rgba(232, 221, 208, 0.3)',
                color: 'var(--color-travertine)',
                fontFamily: 'var(--font-serif)',
                fontSize: '1rem',
                padding: '0.5rem 0',
                outline: 'none'
              }}
              onFocus={(e) => e.target.style.borderBottomColor = 'var(--color-brass)'}
              onBlur={(e) => e.target.style.borderBottomColor = 'rgba(232, 221, 208, 0.3)'}
            />
          </div>

          <div>
            <label
              style={{
                display: 'block',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6rem',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                color: 'var(--color-brass)',
                marginBottom: '0.5rem'
              }}
            >
              Email Address
            </label>
            <input
              type="email"
              required
              style={{
                width: '100%',
                background: 'none',
                border: 'none',
                borderBottom: '1px solid rgba(232, 221, 208, 0.3)',
                color: 'var(--color-travertine)',
                fontFamily: 'var(--font-serif)',
                fontSize: '1rem',
                padding: '0.5rem 0',
                outline: 'none'
              }}
              onFocus={(e) => e.target.style.borderBottomColor = 'var(--color-brass)'}
              onBlur={(e) => e.target.style.borderBottomColor = 'rgba(232, 221, 208, 0.3)'}
            />
          </div>

          <div>
            <label
              style={{
                display: 'block',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6rem',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                color: 'var(--color-brass)',
                marginBottom: '0.5rem'
              }}
            >
              Collection / Project interest
            </label>
            <select
              style={{
                width: '100%',
                background: 'none',
                border: 'none',
                borderBottom: '1px solid rgba(232, 221, 208, 0.3)',
                color: 'var(--color-travertine)',
                fontFamily: 'var(--font-serif)',
                fontSize: '1rem',
                padding: '0.5rem 0',
                outline: 'none',
                cursor: 'none'
              }}
              onFocus={(e) => e.target.style.borderBottomColor = 'var(--color-brass)'}
              onBlur={(e) => e.target.style.borderBottomColor = 'rgba(232, 221, 208, 0.3)'}
            >
              <option value="sanctuary" style={{ background: 'var(--color-bg)', color: 'var(--color-linen)' }}>Sanctuary Furniture Collection</option>
              <option value="sculptures" style={{ background: 'var(--color-bg)', color: 'var(--color-linen)' }}>Bespoke Travertine & Sculptures</option>
              <option value="advisory" style={{ background: 'var(--color-bg)', color: 'var(--color-linen)' }}>Private Art Advisory</option>
            </select>
          </div>

          <button
            type="submit"
            style={{
              background: 'var(--color-brass)',
              color: 'var(--color-bg)',
              border: 'none',
              padding: '1rem',
              marginTop: '1.5rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              cursor: 'none',
              transition: 'opacity 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.opacity = 0.9}
            onMouseLeave={(e) => e.target.style.opacity = 1}
          >
            Submit Request
          </button>
        </form>
      </div>
    </div>
  )
}
