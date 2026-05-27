export const scroll = { raw: 0, smooth: 0, delta: 0, prev: 0, velocity: 0 }

let rafId = null
let isRunning = false

export function startScrollLoop() {
  if (isRunning) return
  isRunning = true

  const tick = () => {
    scroll.prev = scroll.smooth
    
    // Heavier, liquid-smooth easing interpolation (0.026 creates an ultra-luxury cinematic drift)
    scroll.smooth = scroll.smooth + (scroll.raw - scroll.smooth) * 0.026
    
    scroll.delta = scroll.smooth - scroll.prev
    scroll.velocity = Math.abs(scroll.delta) * 100

    rafId = requestAnimationFrame(tick)
  }

  tick()
}

export function stopScrollLoop() {
  if (rafId) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
  isRunning = false
}
