import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { HiOutlineLightBulb, HiOutlineAcademicCap, HiOutlineBriefcase } from 'react-icons/hi'
import { FaGraduationCap } from 'react-icons/fa'
import { useEffect, useState } from 'react'

/**
 * AnimatedCounter component counts up smoothly from 0 to a target number
 * when it scrolls into view.
 */
function AnimatedCounter({ value, duration = 1.2 }) {
  const [count, setCount] = useState(0)
  const elementRef = useRef(null)
  const isInView = useInView(elementRef, { once: true, margin: '-50px' })

  // Extract clean number and suffix (like "+")
  const numericValue = parseInt(value, 10)
  const isPlus = value.toString().includes('+')

  useEffect(() => {
    if (!isInView || isNaN(numericValue)) return

    let start = 0
    const totalSteps = 40
    const stepInterval = (duration * 1000) / totalSteps
    let step = 0

    const timer = setInterval(() => {
      step++
      // Quadratic ease-out formula for a smoother finish
      const progress = step / totalSteps
      const easeProgress = 1 - Math.pow(1 - progress, 2)
      const current = Math.round(numericValue * easeProgress)

      if (step >= totalSteps) {
        setCount(numericValue)
        clearInterval(timer)
      } else {
        setCount(current)
      }
    }, stepInterval)

    return () => clearInterval(timer)
  }, [isInView, numericValue, duration])

  return (
    <span ref={elementRef}>
      {count}
      {isPlus && '+'}
    </span>
  )
}

/**
 * About component outlines Dharshika's professional identity, CSE academic background,
 * patents, and publications.
 */
export default function About() {
  const containerRef = useRef(null)
  const textInView = useInView(containerRef, { once: true, margin: '-100px' })

  const stats = [
    { label: 'Internships', value: '3', desc: 'InternPe, Techsnapie, Mindful AI' },
    { label: 'Major Projects', value: '2', desc: 'Inflection AI & DonorHub' },
    { label: 'Certifications', value: '6+', desc: 'Microsoft, Oracle, Techsnapie, Java' },
  ]

  // Animations config
  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    }
  }

  const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  }

  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex items-center justify-center bg-[#050505] section-spacing overflow-hidden border-t border-white/5"
    >
      {/* Decorative glows */}
      <div className="absolute top-1/3 left-0 -z-10 h-[300px] w-[300px] rounded-full bg-secondary/3 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 -z-10 h-[350px] w-[350px] rounded-full bg-primary/4 blur-[130px] pointer-events-none" />

      <div className="section-container relative z-10 w-full" ref={containerRef}>
        {/* Section title */}
        <motion.div
          initial="hidden"
          animate={textInView ? 'visible' : 'hidden'}
          variants={textVariants}
          className="mb-16 text-center md:text-left"
        >
          <span className="font-mono text-xs md:text-sm tracking-[0.25em] text-primary uppercase mb-3 block">
            01 / About Me
          </span>
          <h2 className="font-outfit text-3xl md:text-5xl font-bold text-white tracking-wide">
            Designing web systems, data insights, & predictive AI models.
          </h2>
        </motion.div>

        {/* Two column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Personal Narrative */}
          <motion.div
            initial="hidden"
            animate={textInView ? 'visible' : 'hidden'}
            variants={textVariants}
            className="lg:col-span-6 space-y-6 text-slate-400 font-light text-base md:text-lg leading-relaxed text-justify"
          >
            <p>
              I am a <span className="text-white font-medium">Computer Science Engineering Student</span> at SNS College of Engineering, 
              passionate about building robust web applications and structuring database solutions. 
              My expertise covers web development—from crafting responsive frontends with HTML5, CSS3, and JavaScript 
              to integrating relational database systems with PHP and MySQL.
            </p>
            <p>
              In addition to web programming, I am a dedicated <span className="text-white font-medium">Power BI Enthusiast</span>. 
              I design analytical KPI dashboards that translate complex business records into interactive visual reports. 
              My analytical curiosity drives me as a <span className="text-white font-medium">Data Analytics Learner</span>, constantly exploring data visualization structures and reporting methods to solve complex business queries.
            </p>
            <p>
              Equipped with a solid problem-solving mindset and time-management skills, I approach every challenge with strategic planning and collaboration. 
              My goal is to develop applications that sit at the intersection of visual precision and scalable code.
            </p>
          </motion.div>

          {/* Right Column: Statistics and Credentials Grid */}
          <div className="lg:col-span-6 w-full">
            <motion.div
              initial="hidden"
              animate={textInView ? 'visible' : 'hidden'}
              variants={gridVariants}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6"
            >
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={cardVariants}
                  className="glass-card glass-card-hover p-6 flex flex-col items-center sm:items-start text-center sm:text-left glow-secondary"
                >
                  <h3 className="font-outfit text-3xl md:text-4xl font-extrabold text-primary mb-1">
                    <AnimatedCounter value={stat.value} />
                  </h3>
                  <span className="font-outfit text-xs font-semibold text-white tracking-wider mb-2">
                    {stat.label}
                  </span>
                  <p className="text-[10px] text-slate-500 font-mono leading-tight">
                    {stat.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* Patent and Publication Showcase */}
            <motion.div
              initial="hidden"
              animate={textInView ? 'visible' : 'hidden'}
              variants={gridVariants}
              className="space-y-4"
            >
              {/* Product Patent */}
              <motion.div
                variants={cardVariants}
                className="glass-card glass-card-hover p-6 flex gap-4 items-start border-l-2 border-l-accent/50"
              >
                <div className="p-3 bg-accent/5 rounded-lg text-accent text-xl mt-1">
                  <HiOutlineLightBulb />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-mono text-[9px] tracking-wider text-accent border border-accent/20 px-2 py-0.5 rounded uppercase font-semibold">
                      Patent Published
                    </span>
                    <span className="font-mono text-[9px] text-slate-500">2026</span>
                  </div>
                  <h4 className="font-outfit text-sm font-bold text-white mb-2 leading-snug">
                    Predictive Earthquake ML Evaluation System
                  </h4>
                  <p className="text-xs text-slate-500 font-light leading-relaxed">
                    Developed an integrated machine learning system designed to evaluate predictive earthquake impacts, 
                    performing structural risk assessments to secure modern infrastructures.
                  </p>
                </div>
              </motion.div>

              {/* Journal Publication */}
              <motion.div
                variants={cardVariants}
                className="glass-card glass-card-hover p-6 flex gap-4 items-start border-l-2 border-l-secondary/50"
              >
                <div className="p-3 bg-secondary/5 rounded-lg text-secondary text-xl mt-1">
                  <HiOutlineAcademicCap />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-mono text-[9px] tracking-wider text-secondary border border-secondary/20 px-2 py-0.5 rounded uppercase font-semibold">
                      Journal Publication
                    </span>
                    <span className="font-mono text-[9px] text-slate-500">ResearchGate</span>
                  </div>
                  <h4 className="font-outfit text-sm font-bold text-white mb-2 leading-snug">
                    Synergetic Drug Coated Titanium Implant Coating
                  </h4>
                  <p className="text-xs text-slate-500 font-light leading-relaxed">
                    Co-authored medical biomaterial research detailing titanium implants coating methods 
                    using synergetic drugs to resist bacterial pathogen colonization.
                  </p>
                </div>
              </motion.div>

              {/* Internships detailed card list */}
              <motion.div
                variants={cardVariants}
                className="glass-card glass-card-hover p-6 flex gap-4 items-start border-l-2 border-l-primary/50"
              >
                <div className="p-3 bg-primary/5 rounded-lg text-primary text-xl mt-1">
                  <HiOutlineBriefcase />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="font-mono text-[9px] tracking-wider text-primary border border-primary/20 px-2 py-0.5 rounded uppercase font-semibold">
                      Professional Training
                    </span>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <li className="text-[11px] text-slate-400 bg-white/2 p-2 rounded border border-white/5">
                      <strong className="text-white block font-outfit text-xs">InternPe</strong>
                      Data Analyst Intern
                    </li>
                    <li className="text-[11px] text-slate-400 bg-white/2 p-2 rounded border border-white/5">
                      <strong className="text-white block font-outfit text-xs">Techsnapie Solutions</strong>
                      Full Stack Dev Intern
                    </li>
                    <li className="text-[11px] text-slate-400 bg-white/2 p-2 rounded border border-white/5">
                      <strong className="text-white block font-outfit text-xs">Mindful AI</strong>
                      Power BI Intern
                    </li>
                  </ul>
                </div>
              </motion.div>

            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
