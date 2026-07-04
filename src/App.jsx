import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import SmoothScroll from './components/common/SmoothScroll'
import MouseGlow from './components/common/MouseGlow'
import LoadingScreen from './components/common/LoadingScreen'
import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Experience from './components/sections/Experience'
import Projects from './components/sections/Projects'
import Certifications from './components/sections/Certifications'
import Education from './components/sections/Education'
import Contact from './components/sections/Contact'

export default function App() {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <>
      {/* Loading overlay with exit animations */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Render site once loading finishes */}
      {!isLoading && (
        <SmoothScroll>
          {/* Custom coastal mouse light trail */}
          <MouseGlow />
          
          <div className="relative min-h-screen bg-bg-dark text-ink selection:bg-primary/20 selection:text-primary">
            {/* Sticky glass navigation */}
            <Navbar />

            {/* Core scroll segments */}
            <main>
              {/* Hero entry section */}
              <Hero />

              {/* Core Page Sections */}
              <About />

              <Skills />

              <Experience />

              <Projects />

              <Certifications />
              
              <Education />
              <Contact />
            </main>

            {/* Global Footer (Rendered at layout base) */}
            <footer className="py-8 border-t border-teal-500/10 bg-[#0A0A0A] text-center text-xs text-slate-500 font-mono">
              <div className="section-container">
                &copy; {new Date().getFullYear()} Dharshika G. Portfolio.
              </div>
            </footer>
          </div>
        </SmoothScroll>
      )}
    </>
  )
}
