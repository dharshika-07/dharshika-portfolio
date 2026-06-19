import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { FaBriefcase } from 'react-icons/fa'
import { TbChartInfographic } from 'react-icons/tb'
import { SiPhp } from 'react-icons/si'

/**
 * Custom inline SVG Component for Microsoft Power BI logo.
 * Prevents missing export compile crashes.
 */
function PowerBiIcon({ className }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M9.01 20.25H3.76A1.51 1.51 0 0 1 2.25 18.74V13.5h6.76zM15.76 20.25H10.51V8.25h6.76a1.51 1.51 0 0 1 1.5 1.51v9.74c.01.4-.14.77-.42 1.05s-.64.44-1.04.45h-1.55zm6.75-9.74v9c0 .41-.17.79-.44 1.06s-.65.43-1.06.43h-2.25V3.75h2.25c.83 0 1.5.67 1.5 1.5z" />
    </svg>
  )
}

// Experiences list data arranged chronologically
const experiences = [
  {
    company: 'InternPe',
    role: 'Data Analyst Intern',
    period: 'Feb 2025 - Mar 2025',
    desc: 'Analyzed datasets and created descriptive models to extract operation insights.',
    techs: ['Python', 'SQL', 'Data Analytics', 'Excel'],
    learnings: [
      'Cleaned and pre-processed raw operational datasets.',
      'Identified trends and anomaly patterns using analytics.',
      'Compiled dashboards to present reports to key stakeholders.'
    ],
    icon: <TbChartInfographic className="text-[#00FFA3]" />,
    glowColor: 'glow-accent',
    accentColor: '#00FFA3'
  },
  {
    company: 'Techsnapie Solutions',
    role: 'Full Stack Development Intern',
    period: 'Jun 2025 - Jul 2025',
    desc: 'Developed and optimized responsive web applications, integrating PHP backends and MySQL databases.',
    techs: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'],
    learnings: [
      'Built interactive features and responsive layouts.',
      'Designed normalized schemas and optimized database transactions.',
      'Integrated server APIs with modern frontend frameworks.'
    ],
    icon: <SiPhp className="text-[#00E5FF] h-5 w-5" />,
    glowColor: 'glow-primary',
    accentColor: '#00E5FF'
  },
  {
    company: 'Mindful AI',
    role: 'Power BI Intern',
    period: 'Jan 2026',
    desc: 'Built analytical dashboards and automated data transformations for high-impact visual reports.',
    techs: ['Power BI', 'DAX', 'Data Viz', 'Modeling'],
    learnings: [
      'Designed interactive business reports with drill-down metrics.',
      'Calculated DAX custom columns and measures.',
      'Structured star-schema models to support visual filters.'
    ],
    icon: <PowerBiIcon className="text-[#F2C811] h-5 w-5" />,
    glowColor: 'glow-secondary',
    accentColor: '#F2C811'
  }
]

/**
 * Experience component renders a scroll-bound career timeline.
 * Fades and fills progress indicator lines as the viewport scrolls.
 */
export default function Experience() {
  const containerRef = useRef(null)
  
  // Track scroll position of the section to fill the connector line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end center']
  })

  // Create a spring configuration to smooth out scroll values
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 20 })

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center bg-[#050505] section-spacing overflow-hidden border-t border-white/5"
    >
      {/* Decorative background lights */}
      <div className="absolute top-1/4 left-1/10 -z-10 h-[300px] w-[300px] rounded-full bg-accent/3 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 -z-10 h-[350px] w-[350px] rounded-full bg-secondary/3 blur-[130px] pointer-events-none" />

      <div className="section-container relative z-10 w-full">
        
        {/* Title block */}
        <div className="mb-20 text-center">
          <span className="font-mono text-xs md:text-sm tracking-[0.25em] text-primary uppercase mb-3 block">
            03 / Experience
          </span>
          <h2 className="font-outfit text-3xl md:text-5xl font-bold text-white tracking-wide">
            My Professional Training Journey
          </h2>
          <p className="text-slate-500 font-light text-sm max-w-md mx-auto mt-4 leading-relaxed">
            Collaborating with teams, creating full-stack web applications, and visualization dashboard solutions.
          </p>
        </div>

        {/* Timeline body wrapper */}
        <div className="relative max-w-4xl mx-auto pl-8 md:pl-0">
          
          {/* Vertical line running down behind items */}
          <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2 rounded-full overflow-hidden">
            {/* Dynamic scroll progress fill line */}
            <motion.div
              style={{ scaleY, originY: 0 }}
              className="w-full h-full bg-gradient-to-b from-primary via-secondary to-accent"
            />
          </div>

          {/* Experience list mapping */}
          <div className="space-y-12 relative">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0
              
              return (
                <div
                  key={exp.company}
                  className={`flex flex-col md:flex-row items-start md:items-center justify-between relative w-full ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Central Node Dot with glow ring */}
                  <div className="absolute left-[-25px] md:left-1/2 top-4 md:top-auto md:-translate-x-1/2 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-[#050505] border-2 border-white/10 group">
                    <motion.div
                      initial={{ scale: 0.8 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      style={{ backgroundColor: exp.accentColor }}
                      className="h-3.5 w-3.5 rounded-full"
                    />
                    {/* Ring highlight halo */}
                    <div 
                      className="absolute -inset-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none blur-[4px]"
                      style={{ border: `1px solid ${exp.accentColor}` }}
                    />
                  </div>

                  {/* Glassmorphic card container */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className={`w-full md:w-[45%] ${exp.glowColor} group`}
                  >
                    <div className="glass-card glass-card-hover p-6 border border-white/5 bg-white/1 relative flex flex-col h-full">
                      {/* Card Header */}
                      <div className="flex items-center gap-3.5 mb-4">
                        <div className="p-2.5 bg-white/2 rounded-lg border border-white/5 text-lg">
                          {exp.icon}
                        </div>
                        <div>
                          <span className="font-mono text-[10px] text-slate-500 block mb-0.5 uppercase tracking-wider">
                            {exp.period}
                          </span>
                          <h3 className="font-outfit text-base font-bold text-white leading-tight">
                            {exp.company}
                          </h3>
                          <span className="text-xs text-primary font-medium">
                            {exp.role}
                          </span>
                        </div>
                      </div>

                      {/* Card Description */}
                      <p className="text-xs text-slate-400 font-light leading-relaxed mb-4">
                        {exp.desc}
                      </p>

                      {/* Learnings bullet list */}
                      <div className="mb-5 space-y-1.5">
                        <strong className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block mb-1">
                          Key Learnings
                        </strong>
                        <ul className="list-disc pl-4 space-y-1 text-slate-400 font-light text-[11px] leading-snug">
                          {exp.learnings.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Tools/Badges wrapper */}
                      <div className="flex flex-wrap gap-1.5 mt-auto">
                        {exp.techs.map((tech) => (
                          <span
                            key={tech}
                            className="text-[9px] bg-white/3 border border-white/5 px-2 py-0.5 rounded text-slate-500 font-mono"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Ambient bottom line glow */}
                      <div 
                        className="h-[2px] w-0 absolute bottom-0 left-0 rounded-b-full transition-all duration-500 ease-out group-hover:w-full"
                        style={{ backgroundColor: exp.accentColor }}
                      />
                    </div>
                  </motion.div>

                  {/* Desktop Spacing Placeholder (Left side indicator when item is on the right) */}
                  <div className="hidden md:block w-[45%]" />
                </div>
              )
            })}
          </div>

        </div>

      </div>
    </section>
  )
}
