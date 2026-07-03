import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { HiOutlineBriefcase, HiOutlineCode } from 'react-icons/hi'

/**
 * AnimatedCounter component counts up smoothly from 0 to a target number
 * when it scrolls into view.
 */
function AnimatedCounter({ value, duration = 1.2 }) {
  const [count, setCount] = useState(0)
  const elementRef = useRef(null)
  const isInView = useInView(elementRef, { once: true, margin: '-50px' })

  const numericValue = parseInt(value, 10)
  const isPlus = value.toString().includes('+')

  useEffect(() => {
    if (!isInView || isNaN(numericValue)) return

    const totalSteps = 40
    const stepInterval = (duration * 1000) / totalSteps
    let step = 0

    const timer = setInterval(() => {
      step++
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
 * About component outlines Dharshika's professional identity
 */
export default function About() {
  const containerRef = useRef(null)
  const textInView = useInView(containerRef, { once: true, margin: '-100px' })

  const stats = [
    { label: 'Internships', value: '3', desc: 'Magizh, Mindful AI, Techsnapie' },
    { label: 'Key Projects', value: '3', desc: 'Full Stack & AI focused' },
    { label: 'Certifications', value: '4', desc: 'Microsoft, Oracle, NPTEL' },
  ]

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
      className="relative min-h-screen w-full flex items-center justify-center section-spacing overflow-hidden border-t border-teal-500/10 bg-[#0A0A0A]"
    >
      <div className="section-container relative z-10 w-full" ref={containerRef}>
        <motion.div
          initial="hidden"
          animate={textInView ? 'visible' : 'hidden'}
          variants={textVariants}
          className="mb-16 text-center md:text-left"
        >
          <span className="font-mono text-xs md:text-sm tracking-[0.25em] text-primary uppercase mb-3 block">
            01 / About Me
          </span>
          <h2 className="font-outfit text-3xl md:text-5xl font-bold text-ink tracking-wide">
            Building scalable solutions with modern web technologies.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Personal Narrative */}
          <motion.div
            initial="hidden"
            animate={textInView ? 'visible' : 'hidden'}
            variants={textVariants}
            className="lg:col-span-6 space-y-6 text-muted font-light text-base md:text-lg leading-relaxed text-justify"
          >
            <p>
              I am a motivated <span className="text-ink font-semibold">Computer Science and Engineering student</span> with hands-on experience in Full Stack Web Development. I specialize in building responsive web applications using React.js, FastAPI, Tailwind CSS, and MySQL.
            </p>
            <p>
              My expertise includes developing RESTful APIs, integrating frontend and backend systems, and collaborating in Agile environments using Git and GitHub. Additionally, I am skilled in Power BI dashboard development, API testing with Postman, and leveraging <span className="text-ink font-semibold">AI-assisted development tools</span> like Cursor AI to enhance productivity.
            </p>
            <p>
              I am passionate about solving real-world problems through scalable software solutions and continuously expanding my technical expertise to deliver high-quality products.
            </p>
          </motion.div>

          {/* Right Column: Statistics Grid and Highlights */}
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
                  <span className="font-outfit text-xs font-semibold text-ink tracking-wider mb-2">
                    {stat.label}
                  </span>
                  <p className="text-[10px] text-slate-400 font-mono leading-tight">
                    {stat.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* Highlights */}
            <motion.div
              initial="hidden"
              animate={textInView ? 'visible' : 'hidden'}
              variants={gridVariants}
              className="space-y-4"
            >
              <motion.div
                variants={cardVariants}
                className="glass-card glass-card-hover p-6 flex gap-4 items-start border-l-2 border-l-primary/60"
              >
                <div className="p-3 bg-[#111] rounded-md text-primary text-xl mt-1 shadow-sm shadow-teal-500/10">
                  <HiOutlineCode />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-outfit text-sm font-bold text-ink mb-2 leading-snug">
                    Full Stack Development
                  </h4>
                  <p className="text-xs text-muted font-light leading-relaxed">
                    Experienced in building complete web architectures with React.js frontend, FastAPI backend, and robust MySQL databases.
                  </p>
                </div>
              </motion.div>

              <motion.div
                variants={cardVariants}
                className="glass-card glass-card-hover p-6 flex gap-4 items-start border-l-2 border-l-secondary/60"
              >
                <div className="p-3 bg-[#111] rounded-md text-secondary text-xl mt-1 shadow-sm shadow-cyan-500/10">
                  <HiOutlineBriefcase />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-outfit text-sm font-bold text-ink mb-2 leading-snug">
                    Professional Experience
                  </h4>
                  <p className="text-xs text-muted font-light leading-relaxed">
                    Interned as a Full Stack Developer and Power BI Analyst, collaborating in Agile teams and building responsive user interfaces.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
