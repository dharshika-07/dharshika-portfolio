import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import { useLenis } from 'lenis/react'
import useTypewriter from '../../hooks/useTypewriter'

/**
 * Hero component represents the landing fold.
 * It shows a typewriter role description, coastal technical typography,
 * social connections, and custom call-to-actions.
 */
export default function Hero() {
  const lenis = useLenis()

  // Custom typewriter words mapping roles
  const roles = ['AUV Systems Enthusiast', 'Marine-Tech Web Developer', 'Data Analytics Learner']
  const typedText = useTypewriter(roles, 90, 50, 2000)

  // Smooth scroll handler
  const handleScrollTo = (e, targetId) => {
    e.preventDefault()
    if (lenis) {
      lenis.scrollTo(targetId, { offset: 0, duration: 1.2 })
    } else {
      const el = document.querySelector(targetId)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Animation variants for children sequence
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    }
  }

  const socialLinks = [
    { icon: <FaGithub />, href: 'https://github.com', label: 'GitHub' },
    { icon: <FaLinkedin />, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: <FaEnvelope />, href: 'mailto:dharshikag@example.com', label: 'Email' }
  ]

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden aurora-bg pt-24"
    >
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none" />

      {/* Hero content container */}
      <div className="section-container relative z-10 w-full text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col max-w-2xl"
        >
          {/* Introduction label */}
          <motion.span
            variants={itemVariants}
            className="font-mono text-xs md:text-sm tracking-[0.25em] text-primary uppercase mb-4"
          >
            AUV Inspired Portfolio
          </motion.span>

          {/* Core Name */}
          <motion.h1
            variants={itemVariants}
            className="font-outfit text-5xl md:text-8xl font-extrabold tracking-tight text-ink mb-4 leading-none"
          >
            Dharshika <span className="text-gradient font-black">G</span>
          </motion.h1>

          {/* Typewriter Role display */}
          <motion.div
            variants={itemVariants}
            className="h-10 md:h-12 flex items-center justify-center md:justify-start mb-6"
          >
            <span className="font-outfit text-xl md:text-3xl font-medium text-slate-700">
              I am a{' '}
              <span className="text-primary font-semibold border-r-2 border-primary/80 pr-1 animate-pulse">
                {typedText}
              </span>
            </span>
          </motion.div>

          {/* Short narrative description */}
          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg font-light text-muted leading-relaxed mb-8 max-w-xl"
          >
            Building bright web interfaces, useful dashboards, and AI/data projects with a marine-tech mindset: clarity, precision, and real-world problem solving.
          </motion.p>

          {/* CTA Buttons row */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 mb-8"
          >
            <a
              href="#projects"
              onClick={(e) => handleScrollTo(e, '#projects')}
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-primary to-accent text-white font-outfit font-bold rounded-md text-sm transition duration-300 hover:-translate-y-0.5 active:scale-[0.98] text-center shadow-lg shadow-cyan-700/15"
            >
              View Projects
            </a>
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, '#contact')}
              className="w-full sm:w-auto px-8 py-3.5 bg-white text-ink border border-cyan-900/15 hover:border-primary/40 hover:text-primary font-outfit font-medium rounded-md text-sm transition-all duration-300 text-center shadow-sm"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Social connections */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center md:justify-start gap-6"
          >
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="text-slate-500 hover:text-primary text-xl transition-colors duration-300"
              >
                {social.icon}
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Coastal AUV-inspired visual schematic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.6 }}
          className="relative h-[300px] w-[300px] md:h-[450px] md:w-[450px] flex items-center justify-center"
        >
          <div className="absolute inset-0 glass-card flex flex-col items-center justify-center text-center p-8 glow-secondary floating overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(8,145,178,0.08),transparent_45%,rgba(16,185,129,0.10))]" />
            <div className="relative h-48 w-48 rounded-full border border-primary/20 flex items-center justify-center bg-cyan-50">
              <div className="absolute inset-4 rounded-full border border-dashed border-primary/30" />
              <div className="absolute inset-10 rounded-full border border-accent/25" />
              <div className="h-7 w-24 rounded-full bg-ink shadow-lg shadow-cyan-900/20" />
              <div className="absolute right-12 top-20 h-4 w-4 rounded-full bg-accent" />
              <div className="absolute left-9 top-24 h-1 w-28 bg-primary/80" />
            </div>
            <p className="relative mt-6 text-xs font-mono tracking-widest text-primary uppercase">
              AUV Data Interface
            </p>
            <p className="relative text-[10px] text-slate-500 mt-2">
              sonar mapping / dashboard logic / web systems
            </p>
          </div>
        </motion.div>
      </div>

      {/* Animated downward arrow scroll prompt */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, repeat: Infinity, duration: 1.5, repeatType: 'reverse' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer hidden md:flex flex-col items-center gap-1.5"
        onClick={(e) => handleScrollTo(e, '#about')}
      >
        <span className="font-mono text-[9px] tracking-[0.3em] text-slate-500 uppercase">Scroll</span>
        <div className="h-8 w-5 rounded-full border border-cyan-900/30 flex items-start justify-center p-1">
          <div className="h-2 w-1 rounded-full bg-primary animate-bounce" />
        </div>
      </motion.div>
    </section>
  )
}
