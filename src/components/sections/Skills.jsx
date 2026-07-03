import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { 
  FaJava, FaGitAlt, FaGithub, FaPython, FaToolbox, FaUsers
} from 'react-icons/fa'
import { 
  SiMysql, SiReact, SiFastapi, SiTailwindcss 
} from 'react-icons/si'
import { MdOutlineComputer, MdOutlineStorage, MdApi } from 'react-icons/md'

function PowerBiIcon({ className }) {
  return (
    <svg role="img" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M9.01 20.25H3.76A1.51 1.51 0 0 1 2.25 18.74V13.5h6.76zM15.76 20.25H10.51V8.25h6.76a1.51 1.51 0 0 1 1.5 1.51v9.74c.01.4-.14.77-.42 1.05s-.64.44-1.04.45h-1.55zm6.75-9.74v9c0 .41-.17.79-.44 1.06s-.65.43-1.06.43h-2.25V3.75h2.25c.83 0 1.5.67 1.5 1.5z" />
    </svg>
  )
}

const marqueeSkills = [
  { name: 'Python', icon: <FaPython className="text-[#3776AB]" /> },
  { name: 'Java', icon: <FaJava className="text-[#007396]" /> },
  { name: 'React.js', icon: <SiReact className="text-[#61DAFB]" /> },
  { name: 'FastAPI', icon: <SiFastapi className="text-[#009688]" /> },
  { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-[#06B6D4]" /> },
  { name: 'MySQL', icon: <SiMysql className="text-[#4479A1]" /> },
  { name: 'Power BI', icon: <PowerBiIcon className="text-[#F2C811] h-4 w-4" /> },
  { name: 'Git', icon: <FaGitAlt className="text-[#F05032]" /> },
  { name: 'GitHub', icon: <FaGithub className="text-white" /> },
]

const categoryCards = [
  {
    title: 'Programming Languages',
    desc: 'Writing structured and efficient logic.',
    icon: <FaPython />,
    glowColor: 'glow-primary',
    gridClass: 'md:col-span-1',
    skills: ['Python', 'Java']
  },
  {
    title: 'Frontend Development',
    desc: 'Crafting semantic web structures and responsive layouts.',
    icon: <MdOutlineComputer />,
    glowColor: 'glow-secondary',
    gridClass: 'md:col-span-1',
    skills: ['HTML5', 'CSS3', 'React.js', 'Tailwind CSS', 'shadcn/ui']
  },
  {
    title: 'Backend Development',
    desc: 'Structuring server logic and creating APIs.',
    icon: <MdApi />,
    glowColor: 'glow-accent',
    gridClass: 'md:col-span-1',
    skills: ['FastAPI', 'REST API Development', 'PHP']
  },
  {
    title: 'Database Architecture',
    desc: 'Modeling tables and managing relationships.',
    icon: <MdOutlineStorage />,
    glowColor: 'glow-secondary',
    gridClass: 'md:col-span-1',
    skills: ['MySQL']
  },
  {
    title: 'Tools & Platforms',
    desc: 'Version control workflows, analytics, and AI assistance.',
    icon: <FaToolbox />,
    glowColor: 'glow-primary',
    gridClass: 'md:col-span-1',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Power BI', 'Cursor AI', 'ChatGPT', 'Claude']
  },
  {
    title: 'Soft Skills',
    desc: 'Teamwork and leadership capabilities.',
    icon: <FaUsers />,
    glowColor: 'glow-accent',
    gridClass: 'md:col-span-1',
    skills: ['Communication', 'Team Collaboration', 'Leadership', 'Problem Solving', 'Public Speaking', 'Event Coordination']
  }
]

function FloatingSkillCard({ card, index }) {
  const cardRef = useRef(null)
  const floatDuration = 5 + (index % 3) * 1.5

  const handleMouseMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const width = rect.width
    const height = rect.height
    const xAngle = ((height / 2 - y) / (height / 2)) * 12
    const yAngle = ((x - width / 2) / (width / 2)) * 12

    el.style.transform = `perspective(800px) rotateX(${xAngle}deg) rotateY(${yAngle}deg) scale3d(1.03, 1.03, 1.03)`
    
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
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: floatDuration, repeat: Infinity, ease: 'easeInOut', delay: index * 0.3 }}
      className="h-full"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`glass-card p-6 relative overflow-hidden h-full flex flex-col justify-between ${card.glowColor} group transition-all duration-300`}
        style={{ transformStyle: 'preserve-3d', transition: 'transform 0.15s ease-out', willChange: 'transform' }}
      >
        <div 
          className="card-spotlight absolute pointer-events-none rounded-full -translate-x-1/2 -translate-y-1/2 opacity-0 blur-[45px] transition-opacity duration-300 bg-teal-500/20 h-[120px] w-[120px]"
          style={{ willChange: 'left, top' }}
        />

        <div className="relative z-10" style={{ transform: 'translateZ(30px)' }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-[#111] rounded-md text-primary group-hover:text-accent transition-colors duration-300 text-base border border-teal-500/20">
              {card.icon}
            </div>
            <h3 className="font-outfit text-sm font-bold tracking-wide text-ink">
              {card.title}
            </h3>
          </div>
          <p className="text-xs text-muted font-light mb-6 leading-relaxed">
            {card.desc}
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap gap-1.5 mt-auto" style={{ transform: 'translateZ(10px)' }}>
          {card.skills.map((skill) => (
            <span key={skill} className="text-[10px] bg-[#111] border border-teal-500/20 rounded-md px-2.5 py-1 text-slate-300 font-mono">
              {skill}
            </span>
          ))}
        </div>

        <div className="h-[2px] w-0 bg-gradient-to-r from-primary via-secondary to-accent absolute bottom-0 left-0 rounded-b-full transition-all duration-500 ease-out group-hover:w-full" />
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })

  const firstRow = [...marqueeSkills, ...marqueeSkills]
  const secondRow = [...marqueeSkills].reverse().concat([...marqueeSkills].reverse())

  return (
    <section
      id="skills"
      className="relative min-h-screen w-full flex flex-col justify-center bg-[#0A0A0A] section-spacing overflow-hidden border-t border-teal-500/10"
    >
      <style>{`
        @keyframes scroll-left {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes scroll-right {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .animate-scroll-left { animation: scroll-left 35s linear infinite; }
        .animate-scroll-right { animation: scroll-right 35s linear infinite; }
      `}</style>

      <div className="section-container relative z-10 w-full" ref={containerRef}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 text-center md:text-left"
        >
          <span className="font-mono text-xs md:text-sm tracking-[0.25em] text-primary uppercase mb-3 block">
            03 / Skills Landscape
          </span>
          <h2 className="font-outfit text-3xl md:text-5xl font-bold text-ink tracking-wide">
            Technical and Soft Skills
          </h2>
        </motion.div>

        <div className="mb-20 space-y-6 w-screen relative left-1/2 -translate-x-1/2 select-none overflow-hidden py-4">
          <div className="flex w-max gap-4 px-4 overflow-hidden">
            <div className="flex gap-4 animate-scroll-left will-change-transform">
              {firstRow.map((skill, index) => (
                <div key={`${skill.name}-row1-${index}`} className="flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#111] border border-teal-500/20 text-slate-300 text-sm font-outfit font-medium hover:border-primary/50 hover:bg-[#1a1a1a] transition-all duration-300 shadow-sm">
                  <span className="text-base">{skill.icon}</span>
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex w-max gap-4 px-4 overflow-hidden">
            <div className="flex gap-4 animate-scroll-right will-change-transform">
              {secondRow.map((skill, index) => (
                <div key={`${skill.name}-row2-${index}`} className="flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#111] border border-cyan-500/20 text-slate-300 text-sm font-outfit font-medium hover:border-secondary/50 hover:bg-[#1a1a1a] transition-all duration-300 shadow-sm">
                  <span className="text-base">{skill.icon}</span>
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2, staggerChildren: 0.08 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
          >
            {categoryCards.map((card, index) => (
              <div key={card.title} className={card.gridClass}>
                <FloatingSkillCard card={card} index={index} />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
