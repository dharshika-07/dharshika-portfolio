import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { FaGraduationCap, FaAward, FaExternalLinkAlt } from 'react-icons/fa'
import { HiOutlineBadgeCheck } from 'react-icons/hi'

/**
 * Custom inline Microsoft SVG Logo Component.
 * Prevents missing export compile crashes.
 */
function MicrosoftIcon({ className }) {
  return (
    <svg viewBox="0 0 23 23" className={className} style={{ width: '1em', height: '1em' }}>
      <rect x="0" y="0" width="10.5" height="10.5" fill="#F25F22" />
      <rect x="11.5" y="0" width="10.5" height="10.5" fill="#7FBA00" />
      <rect x="0" y="11.5" width="10.5" height="10.5" fill="#00A1F1" />
      <rect x="11.5" y="11.5" width="10.5" height="10.5" fill="#FFB900" />
    </svg>
  )
}

/**
 * Custom inline Oracle SVG Logo Component.
 * Prevents missing export compile crashes.
 */
function OracleIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={{ width: '1em', height: '1em' }}>
      <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm0 18.25c-3.45 0-6.25-2.8-6.25-6.25S8.55 5.75 12 5.75s6.25 2.8 6.25 6.25-2.8 6.25-6.25 6.25z" fill="#F80000" />
    </svg>
  )
}

// Master list of credentials
const certificationsData = [
  {
    id: 'full-stack',
    name: 'Full Stack Web Development',
    org: 'Techsnapie Solutions',
    year: '2025',
    category: 'Web Development',
    isFeatured: true,
    logo: <FaGraduationCap className="text-[#00E5FF]" />,
    verifyUrl: 'https://verify.example.com/techsnapie-fullstack',
    glowColor: 'glow-primary',
    accentColor: '#00E5FF'
  },
  {
    id: 'java-nptel',
    name: 'Programming in Java',
    org: 'NPTEL (IIT Madras)',
    year: '2025',
    category: 'Programming',
    isFeatured: false,
    logo: <FaAward className="text-[#7B61FF]" />,
    verifyUrl: 'https://verify.example.com/nptel-java',
    glowColor: 'glow-secondary',
    accentColor: '#7B61FF'
  },
  {
    id: 'azure-ai',
    name: 'Azure AI Fundamentals',
    org: 'Microsoft',
    year: '2025',
    category: 'Artificial Intelligence',
    isFeatured: false,
    logo: <MicrosoftIcon />,
    verifyUrl: 'https://verify.example.com/azure-ai',
    glowColor: 'glow-accent',
    accentColor: '#00FFA3'
  },
  {
    id: 'oracle-ai',
    name: 'OCI AI Foundations',
    org: 'Oracle',
    year: '2025',
    category: 'Artificial Intelligence',
    isFeatured: false,
    logo: <OracleIcon />,
    verifyUrl: 'https://verify.example.com/oracle-ai',
    glowColor: 'glow-accent',
    accentColor: '#00FFA3'
  }
]

// Filter categories
const filterCategories = ['All', 'Web Development', 'Programming', 'Artificial Intelligence']

/**
 * Certifications component creates an interactive credentials portal.
 * Features filter tabs, animated item count indicators, and clean layout animations.
 */
export default function Certifications() {
  const [activeFilter, setActiveFilter] = useState('All')
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })

  // Filtering logic
  const filteredCertifications = certificationsData.filter((cert) => {
    if (activeFilter === 'All') return true
    return cert.category === activeFilter
  })

  // Separate featured spotlight card
  const featuredCert = certificationsData.find(c => c.isFeatured)

  return (
    <section
      id="certifications"
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center bg-[#050505] section-spacing overflow-hidden border-t border-white/5"
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/10 -z-10 h-[300px] w-[300px] rounded-full bg-secondary/3 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 -z-10 h-[350px] w-[350px] rounded-full bg-accent/3 blur-[130px] pointer-events-none" />

      <div className="section-container relative z-10 w-full">
        
        {/* Title block */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="text-center md:text-left">
            <span className="font-mono text-xs md:text-sm tracking-[0.25em] text-primary uppercase mb-3 block">
              05 / Credentials
            </span>
            <h2 className="font-outfit text-3xl md:text-5xl font-bold text-white tracking-wide">
              Verified Certifications
            </h2>
          </div>

          {/* Animated counter indicator */}
          <div className="flex items-center justify-center gap-3 bg-white/2 border border-white/5 px-4 py-2 rounded-full self-center">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            <span className="font-mono text-xs text-slate-400">
              Showing{' '}
              <motion.strong
                key={filteredCertifications.length}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-white"
              >
                {filteredCertifications.length}
              </motion.strong>{' '}
              credentials
            </span>
          </div>
        </div>

        {/* Filter categories tabs */}
        <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-12">
          {filterCategories.map((category) => {
            const isActive = activeFilter === category
            return (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-4 py-2 rounded-full text-xs font-outfit font-medium transition-all duration-300 relative ${
                  isActive ? 'text-[#050505]' : 'text-slate-400 hover:text-white border border-white/5 hover:bg-white/2'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeFilterBackground"
                    className="absolute inset-0 rounded-full bg-primary z-[-1] border border-primary"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {category}
              </button>
            )
          })}
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Column: Spotlight Featured Certification */}
          {featuredCert && activeFilter === 'All' && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 h-full"
            >
              <div className={`glass-card p-8 border border-white/5 bg-white/1 relative h-full flex flex-col justify-between overflow-hidden ${featuredCert.glowColor} group transition-all duration-300 hover:border-white/10`}>
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="font-mono text-[9px] tracking-wider text-primary border border-primary/20 px-2 py-0.5 rounded font-semibold uppercase">
                      Featured Spotlight
                    </span>
                    <span className="font-mono text-[10px] text-slate-500">{featuredCert.year}</span>
                  </div>

                  {/* Logo container */}
                  <div className="h-16 w-16 rounded-xl border border-white/5 bg-white/2 flex items-center justify-center text-3xl mb-6 glow-primary">
                    {featuredCert.logo}
                  </div>

                  <h3 className="font-outfit text-xl md:text-2xl font-bold text-white mb-2 leading-tight">
                    {featuredCert.name}
                  </h3>
                  <span className="text-sm text-slate-400 block mb-6">
                    Issued by {featuredCert.org}
                  </span>
                </div>

                {/* Bottom row actions */}
                <div className="mt-8 flex items-center justify-between gap-4">
                  <span className="text-xs font-mono text-primary font-semibold uppercase tracking-wider flex items-center gap-1.5">
                    <HiOutlineBadgeCheck className="text-base" /> Web Tech Verified
                  </span>
                  
                  <a
                    href={featuredCert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-slate-400 hover:text-white text-xs transition-all duration-200"
                    aria-label="Verify Certificate"
                  >
                    <FaExternalLinkAlt />
                  </a>
                </div>

                {/* Ambient bottom line glow */}
                <div className="h-[2px] w-0 bg-primary absolute bottom-0 left-0 rounded-b-full transition-all duration-500 ease-out group-hover:w-full" />
              </div>
            </motion.div>
          )}

          {/* Right Column / Standard Cards List */}
          <div className={`${activeFilter === 'All' ? 'lg:col-span-7' : 'lg:col-span-12'} grid grid-cols-1 sm:grid-cols-2 gap-6`}>
            <AnimatePresence mode="popLayout">
              {filteredCertifications
                .filter(c => activeFilter !== 'All' || !c.isFeatured) // Do not repeat featured item in main grid
                .map((cert) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    key={cert.id}
                    className="h-full"
                  >
                    <div className={`glass-card p-6 border border-white/5 bg-white/1 relative h-full flex flex-col justify-between ${cert.glowColor} group transition-all duration-300 hover:border-white/10`}>
                      <div>
                        {/* Header metadata */}
                        <div className="flex items-center justify-between mb-4">
                          <span className="font-mono text-[9px] tracking-wider text-slate-500 uppercase">
                            {cert.category}
                          </span>
                          <span className="font-mono text-[9px] text-slate-500">
                            {cert.year}
                          </span>
                        </div>

                        {/* Title and Logo */}
                        <div className="flex items-center gap-3.5 mb-4">
                          <div className="p-2.5 bg-white/2 rounded-lg border border-white/5 text-lg">
                            {cert.logo}
                          </div>
                          <div>
                            <h3 className="font-outfit text-sm font-bold text-white leading-tight">
                              {cert.name}
                            </h3>
                            <span className="text-[11px] text-slate-500 mt-1 block">
                              {cert.org}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Verification Link */}
                      <div className="mt-6 flex items-center justify-between">
                        <span className="text-[10px] text-slate-600 font-mono flex items-center gap-1">
                          <HiOutlineBadgeCheck /> Verified Exam
                        </span>
                        
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1.5 text-[10px] font-mono text-slate-500 hover:text-white transition-colors duration-200 uppercase"
                        >
                          Verify <FaExternalLinkAlt className="text-[8px]" />
                        </a>
                      </div>

                      {/* Ambient bottom line glow */}
                      <div 
                        className="h-[2px] w-0 absolute bottom-0 left-0 rounded-b-full transition-all duration-500 ease-out group-hover:w-full"
                        style={{ backgroundColor: cert.accentColor }}
                      />
                    </div>
                  </motion.div>
                ))}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  )
}
