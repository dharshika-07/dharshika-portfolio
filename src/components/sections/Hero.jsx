import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import { useLenis } from 'lenis/react'
import useTypewriter from '../../hooks/useTypewriter'

/**
 * Hero component represents the landing fold.
 * It shows a typewriter role description, premium Vercel-style typography,
 * social connections, and custom call-to-actions.
 */
export default function Hero() {
  const lenis = useLenis()

  // Custom typewriter words mapping roles
  const roles = ['Aspiring Web Developer', 'Power BI Enthusiast', 'Data Analytics Learner']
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
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#050505] pt-16"
    >
      {/* Decorative ambient neon orbs in background */}
      <div className="absolute top-1/4 left-1/10 -z-10 h-[350px] w-[350px] rounded-full bg-primary/10 blur-[100px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/10 -z-10 h-[450px] w-[450px] rounded-full bg-secondary/8 blur-[120px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[600px] w-[600px] rounded-full bg-accent/3 blur-[140px] floating" />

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
            Hi there, I'm
          </motion.span>

          {/* Core Name */}
          <motion.h1
            variants={itemVariants}
            className="font-outfit text-5xl md:text-8xl font-extrabold tracking-tight text-white mb-4 leading-none"
          >
            Dharshika <span className="text-gradient font-black">G</span>
          </motion.h1>

          {/* Typewriter Role display */}
          <motion.div
            variants={itemVariants}
            className="h-10 md:h-12 flex items-center justify-center md:justify-start mb-6"
          >
            <span className="font-outfit text-xl md:text-3xl font-medium text-slate-300">
              I am a{' '}
              <span className="text-secondary font-semibold border-r-2 border-secondary/80 pr-1 animate-pulse">
                {typedText}
              </span>
            </span>
          </motion.div>

          {/* Short narrative description */}
          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg font-light text-slate-400 leading-relaxed mb-8 max-w-lg"
          >
            Building intelligent applications, interactive dashboards, and modern web experiences.
          </motion.p>

          {/* CTA Buttons row */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 mb-8"
          >
            <a
              href="#projects"
              onClick={(e) => handleScrollTo(e, '#projects')}
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-primary to-secondary text-[#050505] font-outfit font-bold rounded-lg text-sm transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] text-center glow-primary"
            >
              View Projects
            </a>
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, '#contact')}
              className="w-full sm:w-auto px-8 py-3.5 bg-white/5 text-white border border-white/10 hover:bg-white/10 font-outfit font-medium rounded-lg text-sm transition-all duration-300 hover:border-white/20 text-center"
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
                className="text-slate-400 hover:text-primary text-xl transition-colors duration-300"
              >
                {social.icon}
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Visual Showcase placeholder (To be replaced with Three.js scene later) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.6 }}
          className="relative h-[300px] w-[300px] md:h-[450px] md:w-[450px] flex items-center justify-center"
        >
          {/* Glass frame mimicking mock canvas */}
          <div className="absolute inset-0 glass-card flex flex-col items-center justify-center text-center p-8 border border-white/5 bg-white/1 glow-secondary floating">
            <div className="h-40 w-40 rounded-full border border-primary/20 flex items-center justify-center bg-primary/2">
              <span className="text-3xl text-primary animate-pulse font-mono font-bold">&lt; / &gt;</span>
            </div>
            <p className="mt-6 text-xs font-mono tracking-widest text-slate-500 uppercase">
              3D WebGL Canvas Layer
            </p>
            <p className="text-[10px] text-slate-600 mt-2">
              (Three.js Scene will mount here)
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
        <div className="h-8 w-5 rounded-full border border-slate-500/40 flex items-start justify-center p-1">
          <div className="h-2 w-1 rounded-full bg-primary animate-bounce" />
        </div>
      </motion.div>
    </section>
  )
}
