import { ReactLenis } from 'lenis/react'

/**
 * SmoothScroll component wraps the application in the Lenis smooth scroller.
 * This provides inertial scroll behavior across all browsers and operating systems,
 * which is standard for Apple/Linear-style premium websites.
 */
export default function SmoothScroll({ children }) {
  // Lenis configuration options
  const lenisOptions = {
  lerp: 0.1,
  smoothWheel: true,
  wheelMultiplier: 1,
  orientation: 'vertical',
  gestureOrientation: 'vertical',
  smoothTouch: false,
}

  return (
    <ReactLenis root options={lenisOptions}>
      {children}
    </ReactLenis>
  )
}
