import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { 
  FaJava, FaHtml5, FaCss3Alt, FaGitAlt, FaGithub, FaCode, FaBookOpen 
} from 'react-icons/fa'
import { 
  SiMysql, SiC, SiJavascript, SiPhp 
} from 'react-icons/si'
import { MdDashboard, MdAutoAwesome } from 'react-icons/md'
import { RiCpuLine, RiDatabase2Line } from 'react-icons/ri'
import { TbChartInfographic } from 'react-icons/tb'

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

// Marquee skills list - updated to match the active toolkit (No React, No Node, No Python, No AI)
const marqueeSkills = [
  { name: 'HTML5', icon: <FaHtml5 className="text-[#E34F26]" /> },
  { name: 'CSS3', icon: <FaCss3Alt className="text-[#1572B6]" /> },
  { name: 'JavaScript', icon: <SiJavascript className="text-[#F7DF1E]" /> },
  { name: 'PHP', icon: <SiPhp className="text-[#777BB4]" /> },
  { name: 'MySQL', icon: <SiMysql className="text-[#4479A1]" /> },
  { name: 'Power BI', icon: <PowerBiIcon className="text-[#F2C811] h-4 w-4" /> },
  { name: 'Data Visualization', icon: <TbChartInfographic className="text-[#00FFA3]" /> },
  { name: 'Dashboard Development', icon: <MdDashboard className="text-[#00E5FF]" /> },
  { name: 'Java', icon: <FaJava className="text-[#007396]" /> },
  { name: 'C', icon: <SiC className="text-[#A8B9CC]" /> },
  { name: 'Git', icon: <FaGitAlt className="text-[#F05032]" /> },
  { name: 'GitHub', icon: <FaGithub className="text-[#FFF]" /> },
  { name: 'VS Code', icon: <FaCode className="text-[#007ACC]" /> },
]

// 6 Category bento cards configuration
const categoryCards = [
  {
    title: 'Programming',
    desc: 'Writing structured and efficient logic in compiled systems.',
    icon: <RiCpuLine />,
    glowColor: 'glow-primary',
    gridClass: 'md:col-span-1',
    skills: ['Java', 'C']
  },
  {
    title: 'Backend Development',
    desc: 'Structuring server logic and parsing API payloads.',
    icon: <SiPhp />,
    glowColor: 'glow-secondary',
    gridClass: 'md:col-span-1',
    skills: ['PHP']
  },
  {
    title: 'Database Architecture',
    desc: 'Modeling tables and optimizing MySQL queries.',
    icon: <SiMysql />,
    glowColor: 'glow-accent',
    gridClass: 'md:col-span-1',
    skills: ['MySQL', 'Query Structure']
  },
  {
    title: 'Frontend Development',
    desc: 'Crafting semantic web structures and modern script behaviors.',
    icon: <FaHtml5 />,
    glowColor: 'glow-secondary',
    gridClass: 'md:col-span-1',
    skills: ['HTML5', 'CSS3', 'JavaScript']
  },
  {
    title: 'Data Analytics & Visualization',
    desc: 'Designing reporting layouts, KPI dashboards, and custom DAX measures.',
    icon: <PowerBiIcon />,
    glowColor: 'glow-primary',
    gridClass: 'md:col-span-2',
    skills: ['Power BI', 'Dashboard Dev', 'Data Visualization', 'DAX']
  },
  {
    title: 'Tools & Platforms',
    desc: 'Version control workflows, staging repositories, and workspace configuration.',
    icon: <FaCode />,
    glowColor: 'glow-accent',
    gridClass: 'md:col-span-3',
    skills: ['Git', 'GitHub', 'VS Code']
  }
]

/**
 * Interactive Skill Card component that implements:
 * 1. 3D Mouse Hover Tilt
 * 2. Internal Mouse Glow
 * 3. Continuous floating animation
 */
function FloatingSkillCard({ card, index }) {
  const cardRef = useRef(null)

  // Floating speed varies slightly per card to make floats look natural
  const floatDuration = 5 + (index % 3) * 1.5

  const handleMouseMove = (e) => {
    const el = cardRef.current
    if (!el) return
    
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left // Mouse position relative to element bounds
    const y = e.clientY - rect.top

    const width = rect.width
    const height = rect.height

    const xAngle = ((height / 2 - y) / (height / 2)) * 12 // Tilts up to 12 degrees
    const yAngle = ((x - width / 2) / (width / 2)) * 12

    // Apply inline style transforms directly for 60fps performance
    el.style.transform = `perspective(800px) rotateX(${xAngle}deg) rotateY(${yAngle}deg) scale3d(1.03, 1.03, 1.03)`
    
    // Position inner light reflection glow
    const spotlight = el.querySelector('.card-spotlight')
    if (spotlight) {
      spotlight.style.opacity = '1'
      spotlight.style.left = `${x}px`
      spotlight.style.top = `${y}px`
    }
  }

  const handleMouseLeave = () => {
    const el = cardRef.current
    if (!el) return
    
    el.style.transform = `perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`
    
    const spotlight = el.querySelector('.card-spotlight')
    if (spotlight) {
      spotlight.style.opacity = '0'
    }
  }

  return (
    <motion.div
      animate={{
        y: [0, -10, 0],
      }}
      transition={{
        duration: floatDuration,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: index * 0.3
      }}
      className="h-full"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`glass-card p-6 border border-white/5 bg-white/1 relative overflow-hidden h-full flex flex-col justify-between ${card.glowColor} group transition-all duration-300 hover:border-white/10`}
        style={{
          transformStyle: 'preserve-3d',
          transition: 'transform 0.15s ease-out',
          willChange: 'transform'
        }}
      >
        {/* Spot light hover cursor overlay */}
        <div 
          className="card-spotlight absolute pointer-events-none rounded-full -translate-x-1/2 -translate-y-1/2 opacity-0 blur-[45px] transition-opacity duration-300 bg-white/6 h-[120px] w-[120px]"
          style={{ willChange: 'left, top' }}
        />

        <div className="relative z-10" style={{ transform: 'translateZ(30px)' }}>
          {/* Card title block */}
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-white/2 rounded-lg text-slate-300 group-hover:text-primary transition-colors duration-300 text-base border border-white/5">
              {card.icon}
            </div>
            <h3 className="font-outfit text-sm font-bold tracking-wide text-white">
              {card.title}
            </h3>
          </div>

          <p className="text-xs text-slate-400 font-light mb-6 leading-relaxed">
            {card.desc}
          </p>
        </div>

        {/* Skill tag list inside card */}
        <div className="relative z-10 flex flex-wrap gap-1.5 mt-auto" style={{ transform: 'translateZ(10px)' }}>
          {card.skills.map((skill) => (
            <span
              key={skill}
              className="text-[10px] bg-white/3 border border-white/5 rounded-md px-2.5 py-1 text-slate-400 font-mono"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Ambient bottom line highlight */}
        <div className="h-[2px] w-0 bg-gradient-to-r from-primary via-secondary to-accent absolute bottom-0 left-0 rounded-b-full transition-all duration-500 ease-out group-hover:w-full" />
      </div>
    </motion.div>
  )
}

/**
 * Animated premium Skills component.
 * Features:
 * 1. Dual directional infinite marquee rows (left & right).
 * 2. Float animating, mouse parallax tilted cards.
 */
export default function Skills() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })

  // Duplicate list arrays to support seamless infinite looping scrolling
  const firstRow = [...marqueeSkills, ...marqueeSkills]
  const secondRow = [...marqueeSkills].reverse().concat([...marqueeSkills].reverse())

  // Floating background particles
  const particles = Array.from({ length: 4 })

  return (
    <section
      id="skills"
      className="relative min-h-screen w-full flex flex-col justify-center bg-[#050505] section-spacing overflow-hidden border-t border-white/5"
    >
      {/* Scroll Keyframe style overrides injected directly in DOM */}
      <style>{`
        @keyframes scroll-left {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes scroll-right {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .animate-scroll-left {
          animation: scroll-left 35s linear infinite;
        }
        .animate-scroll-right {
          animation: scroll-right 35s linear infinite;
        }
      `}</style>

      {/* Decorative glows */}
      <div className="absolute top-1/3 left-0 -z-10 h-[300px] w-[300px] rounded-full bg-secondary/3 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 -z-10 h-[350px] w-[350px] rounded-full bg-primary/4 blur-[130px] pointer-events-none" />

      <div className="section-container relative z-10 w-full" ref={containerRef}>
        
        {/* Animated Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 text-center md:text-left"
        >
          <span className="font-mono text-xs md:text-sm tracking-[0.25em] text-primary uppercase mb-3 block">
            02 / Skills Experience
          </span>
          <h2 className="font-outfit text-3xl md:text-5xl font-bold text-white tracking-wide">
            Interactive skill landscape & framework grid.
          </h2>
        </motion.div>

        {/* Section 1: Infinite Scrolling Marquee */}
        <div className="mb-20 space-y-6 w-screen relative left-1/2 -translate-x-1/2 select-none overflow-hidden py-4">
          
          {/* Row 1: Scrolls Left */}
          <div className="flex w-max gap-4 px-4 overflow-hidden">
            <div className="flex gap-4 animate-scroll-left will-change-transform">
              {firstRow.map((skill, index) => (
                <div
                  key={`${skill.name}-row1-${index}`}
                  className="flex items-center gap-2.5 px-6 py-3 rounded-full bg-white/2 border border-white/5 text-slate-200 text-sm font-outfit font-medium hover:border-primary/20 hover:bg-white/5 transition-all duration-300"
                >
                  <span className="text-base">{skill.icon}</span>
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Scrolls Right */}
          <div className="flex w-max gap-4 px-4 overflow-hidden">
            <div className="flex gap-4 animate-scroll-right will-change-transform">
              {secondRow.map((skill, index) => (
                <div
                  key={`${skill.name}-row2-${index}`}
                  className="flex items-center gap-2.5 px-6 py-3 rounded-full bg-white/2 border border-white/5 text-slate-200 text-sm font-outfit font-medium hover:border-secondary/20 hover:bg-white/5 transition-all duration-300"
                >
                  <span className="text-base">{skill.icon}</span>
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Section 2: Floating Parallax Bento Cards Grid */}
        <div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2, staggerChildren: 0.08 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
          >
            {categoryCards.map((card, index) => (
              <div
                key={card.title}
                className={card.gridClass}
              >
                {/* Floating background particles inside Bento box */}
                <FloatingSkillCard card={card} index={index} />
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  )
}
