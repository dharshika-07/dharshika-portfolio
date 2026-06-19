import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLenis } from 'lenis/react'
import { HiMenuAlt3, HiX } from 'react-icons/hi'

// Nav links mapping corresponding to DOM IDs
const navLinks = [
  { label: 'Home', target: '#hero' },
  { label: 'About', target: '#about' },
  { label: 'Skills', target: '#skills' },
  { label: 'Experience', target: '#experience' },
  { label: 'Projects', target: '#projects' },
  { label: 'Contact', target: '#contact' },
]

/**
 * Navbar component provides a sticky glassmorphic navigation header.
 * It tracks scrolling progress to highlight active sections using IntersectionObserver
 * and utilizes Lenis scroll context to scroll to targets smoothly.
 */
export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const lenis = useLenis()

  // IntersectionObserver to set active section during scroll
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -50% 0px', // Highlights as section enters center
      threshold: 0.1,
    }

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    // Observe each section element
    navLinks.forEach((link) => {
      const sectionId = link.target.replace('#', '')
      const el = document.getElementById(sectionId)
      if (el) observer.observe(el)
    })

    // Listen to window scroll to apply extra blur state
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  // Smooth scroll to target section
  const handleScrollTo = (e, target) => {
    e.preventDefault()
    setMobileMenuOpen(false)
    
    if (lenis) {
      lenis.scrollTo(target, { offset: 0, duration: 1.2 })
    } else {
      const el = document.querySelector(target)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? 'glass-nav py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="section-container flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleScrollTo(e, '#hero')}
            className="group font-outfit text-xl font-bold tracking-tight text-white flex items-center gap-1.5"
          >
            <span className="h-2 w-2 rounded-full bg-primary group-hover:scale-150 transition-transform duration-300" />
            Dharshika <span className="text-primary">G</span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.target.replace('#', '')
              return (
                <a
                  key={link.label}
                  href={link.target}
                  onClick={(e) => handleScrollTo(e, link.target)}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-full ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {/* Sliding active highlight background */}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavBackground"
                      className="absolute inset-0 z-[-1] rounded-full bg-white/5 border border-white/5"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.label}
                </a>
              )
            })}
          </nav>

          {/* Mobile Hamburguer Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="block md:hidden text-slate-300 hover:text-white transition-colors duration-200"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <HiX className="h-6 w-6" /> : <HiMenuAlt3 className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Sliding Overlay Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-x-0 top-16 z-30 flex flex-col bg-[#050505]/95 border-b border-white/5 p-6 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link, index) => {
                const isActive = activeSection === link.target.replace('#', '')
                return (
                  <motion.a
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    key={link.label}
                    href={link.target}
                    onClick={(e) => handleScrollTo(e, link.target)}
                    className={`py-2.5 text-base font-medium border-b border-white/2 transition-colors duration-200 ${
                      isActive ? 'text-primary' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </motion.a>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
