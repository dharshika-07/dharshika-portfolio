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
          {/* Custom neon mouse glow trail */}
          <MouseGlow />
          
          <div className="relative min-h-screen text-slate-100 bg-[#050505] selection:bg-primary/20 selection:text-primary">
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

              <section id="contact" className="min-h-screen flex items-center justify-center section-spacing border-t border-white/5 bg-[#050505]">
                <div className="glass-card p-12 max-w-xl text-center glow-accent">
                  <h2 className="text-3xl font-bold text-accent mb-4 font-outfit">Contact Section</h2>
                  <p className="text-slate-400 font-light text-sm">
                    EmailJS powered communications form.
                  </p>
                </div>
              </section>
            </main>

            {/* Global Footer (Rendered at layout base) */}
            <footer className="py-8 border-t border-white/5 text-center text-xs text-slate-500 font-mono">
              <div className="section-container">
                &copy; {new Date().getFullYear()} Dharshika G. All rights reserved. Built with Tailwind v4.
              </div>
            </footer>
          </div>
        </SmoothScroll>
      )}
    </>
  )
}
