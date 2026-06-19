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

              <section id="contact" className="min-h-screen flex items-center justify-center section-spacing border-t border-cyan-900/10 coastal-band">
                <div className="glass-card p-10 md:p-12 max-w-xl text-center glow-accent">
                  <span className="font-mono text-xs tracking-[0.25em] text-primary uppercase mb-3 block">
                    06 / Contact
                  </span>
                  <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4 font-outfit">Let us build something useful.</h2>
                  <p className="text-muted font-light text-sm leading-relaxed mb-8">
                    Open to web development, analytics dashboards, and AI-driven project collaborations.
                  </p>
                  <a
                    href="mailto:dharshikag@example.com"
                    className="inline-flex items-center justify-center rounded-md bg-gradient-to-r from-primary to-accent px-6 py-3 text-sm font-bold text-white shadow-lg shadow-cyan-700/15 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                  >
                    Email Me
                  </a>
                </div>
              </section>
            </main>

            {/* Global Footer (Rendered at layout base) */}
            <footer className="py-8 border-t border-cyan-900/10 bg-white text-center text-xs text-slate-500 font-mono">
              <div className="section-container">
                &copy; {new Date().getFullYear()} Dharshika G. Coastal portfolio experience.
              </div>
            </footer>
          </div>
        </SmoothScroll>
      )}
    </>
  )
}
