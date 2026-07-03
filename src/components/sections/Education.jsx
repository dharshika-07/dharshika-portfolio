import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaGraduationCap } from 'react-icons/fa'

export default function Education() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })

  return (
    <section
      id="education"
      ref={containerRef}
      className="relative w-full flex items-center justify-center bg-[#0A0A0A] section-spacing overflow-hidden border-t border-teal-500/10"
    >
      <div className="section-container relative z-10 w-full">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 text-center md:text-left"
        >
          <span className="font-mono text-xs md:text-sm tracking-[0.25em] text-primary uppercase mb-3 block">
            06 / Education
          </span>
          <h2 className="font-outfit text-3xl md:text-5xl font-bold text-ink tracking-wide">
            Academic Background
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass-card p-8 md:p-10 relative overflow-hidden glow-primary group transition-all duration-300">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(20,184,166,0.05),transparent_48%,rgba(6,182,212,0.05))]" />
            
            <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start md:items-center">
              
              <div className="h-24 w-24 rounded-full border border-teal-500/20 bg-[#111] flex items-center justify-center text-4xl text-primary shadow-lg shadow-teal-500/10 shrink-0">
                <FaGraduationCap />
              </div>

              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                  <h3 className="font-outfit text-2xl md:text-3xl font-bold text-ink">
                    SNS College of Engineering
                  </h3>
                  <span className="font-mono text-xs text-primary border border-primary/20 px-3 py-1 rounded-full uppercase tracking-wider bg-[#111]">
                    2024 - 2028
                  </span>
                </div>
                
                <h4 className="text-lg text-slate-300 font-medium mb-4">
                  Bachelor of Engineering – Computer Science and Engineering
                </h4>
                
                <div className="flex flex-wrap gap-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider mb-1">Location</span>
                    <span className="text-sm text-slate-300">Coimbatore, Tamil Nadu</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider mb-1">Current CGPA</span>
                    <span className="text-sm text-primary font-bold">8.7 <span className="text-xs text-slate-400 font-normal">(Till III Semester)</span></span>
                  </div>
                </div>
              </div>

            </div>

            <div className="h-[2px] w-0 bg-primary absolute bottom-0 left-0 rounded-b-full transition-all duration-500 ease-out group-hover:w-full" />
          </div>
        </motion.div>

      </div>
    </section>
  )
}
