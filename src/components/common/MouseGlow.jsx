import { useEffect, useRef } from 'react'

/**
 * MouseGlow component creates a subtle coastal cursor follower.
 * It uses linear interpolation (lerp) inside a requestAnimationFrame loop
 * to glide smoothly behind the mouse, creating a high-performance (60fps) visual.
 */
export default function MouseGlow() {
  const glowRef = useRef(null)

  useEffect(() => {
    const glow = glowRef.current
    if (!glow) return

    // Target coordinates (actual mouse position)
    let targetX = -500
    let targetY = -500

    // Current coordinates (glow position, lags slightly for smooth physics)
    let currentX = -500
    let currentY = -500

    // Capture mouse coordinates on move
    const handleMouseMove = (event) => {
      targetX = event.clientX
      targetY = event.clientY
    }

    // Capture mouse leaving or entering the window
    const handleMouseLeave = () => {
      // Move offscreen when mouse leaves
      targetX = -1000
      targetY = -1000
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)

    let animationFrameId

    // 60FPS Render Loop
    const tick = () => {
      // Lerp formula: current = current + (target - current) * factor
      // 0.06 creates a highly responsive, premium elastic drag effect
      currentX += (targetX - currentX) * 0.06
      currentY += (targetY - currentY) * 0.06

      // Direct DOM manipulation bypasses React render cycles for speed
      glow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`

      animationFrameId = requestAnimationFrame(tick)
    }

    tick()

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <div
      ref={glowRef}
      className="pointer-events-none fixed top-0 left-0 z-30 hidden h-[360px] w-[360px] rounded-full opacity-60 mix-blend-multiply blur-[70px] md:block"
      style={{
        background: 'radial-gradient(circle, rgba(8, 145, 178, 0.12) 0%, rgba(16, 185, 129, 0.10) 48%, rgba(255, 255, 255, 0) 72%)',
        willChange: 'transform',
        transform: 'translate3d(-1000px, -1000px, 0)',
      }}
    />
  )
}
