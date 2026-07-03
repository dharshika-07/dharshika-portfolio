import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiOutlineSparkles, HiOutlineChevronDown, HiOutlineChevronUp, HiOutlineDatabase } from 'react-icons/hi'
import { FaHeartbeat, FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const projectsData = [
  {
    id: 'student-management',
    title: 'Student Management System',
    role: 'Full Stack Developer',
    date: 'Ongoing',
    category: 'Full Stack Web Application',
    status: 'In Progress',
    desc: 'A complete full-stack web portal managing student records and operations.',
    techs: ['React.js', 'FastAPI', 'REST APIs', 'Postman', 'Git/GitHub'],
    features: [
      'Built a full-stack Student Management System using React.js, FastAPI',
      'Developed REST APIs, implemented CRUD operations, and designed UI.',
      'Used Postman for API testing and Git/GitHub for version control.'
    ],
    icon: <HiOutlineDatabase className="text-primary" />,
    isFeatured: true,
    glowColor: 'glow-primary',
    accentColor: '#14B8A6'
  },
  {
    id: 'blood-bank',
    title: 'Blood Bank Management System',
    role: 'Developer',
    date: 'Completed',
    category: 'Web Application & AI',
    status: 'Completed',
    desc: 'A responsive application designed to streamline blood bank management processes with accessibility in mind.',
    techs: ['Design Thinking', 'Empathy Mapping', 'AI Solutions'],
    features: [
      'Developed a responsive blood bank management application.',
      'Applied Design Thinking methodology during development.',
      'Conducted user research and empathy mapping.',
      'Designed an AI-based accessibility solution.'
    ],
    icon: <FaHeartbeat className="text-secondary" />,
    isFeatured: false,
    glowColor: 'glow-secondary',
    accentColor: '#06B6D4'
  },
  {
    id: 'infection-ai',
    title: 'Infection AI Challenge',
    role: 'Ideator',
    date: 'Completed',
    category: 'AI Concept & Solution',
    status: 'Completed',
    desc: 'An AI-driven solution addressing accessibility challenges through design thinking.',
    techs: ['AI', 'Design Thinking', 'Problem Solving'],
    features: [
      'Developed an AI-driven accessibility solution using Design Thinking.',
      'Identified real-world challenges and proposed innovative solutions.',
      'Focused on user-centric design methodologies.'
    ],
    icon: <HiOutlineSparkles className="text-accent" />,
    isFeatured: false,
    glowColor: 'glow-accent',
    accentColor: '#0ea5e9'
  }
]

function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className={`glass-card p-6 relative flex flex-col justify-between ${project.glowColor} group transition-all duration-300 h-full`}>
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono text-[9px] tracking-wider text-slate-400 uppercase">
            {project.category}
          </span>
          <span 
            className="font-mono text-[9px] px-2 py-0.5 border rounded-full uppercase"
            style={{ borderColor: `${project.accentColor}30`, color: project.accentColor }}
          >
            {project.status}
          </span>
        </div>

        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 bg-[#111] rounded-md border border-teal-500/20 text-base shadow-sm">
            {project.icon}
          </div>
          <h3 className="font-outfit text-base font-bold text-ink leading-tight">
            {project.title}
          </h3>
        </div>

        <p className="text-xs text-muted font-light leading-relaxed mb-6">
          {project.desc}
        </p>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex cursor-pointer items-center gap-1.5 text-[10px] font-mono tracking-wider text-slate-400 uppercase hover:text-primary transition-colors duration-200 mb-4"
        >
          {expanded ? (
            <>Hide Features <HiOutlineChevronUp /></>
          ) : (
            <>View Features <HiOutlineChevronDown /></>
          )}
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <ul className="list-disc pl-4 space-y-1.5 mb-6 text-[11px] text-muted font-light">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex flex-col gap-4 mt-auto relative z-10">
        <div className="flex flex-wrap gap-1.5">
          {project.techs.map((tech) => (
            <span key={tech} className="text-[9px] bg-[#111] border border-teal-500/20 px-2 py-0.5 rounded text-slate-300 font-mono transition-colors duration-300 hover:text-primary">
              {tech}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-3 pt-2">
          <a href="https://github.com/dharshika-07" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-[10px] uppercase font-mono tracking-wider text-slate-400 hover:text-primary transition-colors">
            <FaGithub /> GitHub
          </a>
          <a href="#" className="flex items-center gap-1.5 text-[10px] uppercase font-mono tracking-wider text-slate-400 hover:text-primary transition-colors">
            <FaExternalLinkAlt /> Live Demo
          </a>
        </div>
      </div>

      <div className="h-[2px] w-0 absolute bottom-0 left-0 rounded-b-full transition-all duration-500 ease-out group-hover:w-full" style={{ backgroundColor: project.accentColor }} />
    </div>
  )
}

export default function Projects() {
  const containerRef = useRef(null)
  const featuredProject = projectsData.find(p => p.isFeatured)
  const secondaryProjects = projectsData.filter(p => !p.isFeatured)

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center bg-[#0A0A0A] section-spacing overflow-hidden border-t border-teal-500/10"
    >
      <div className="section-container relative z-10 w-full">
        
        <div className="mb-16 text-center md:text-left">
          <span className="font-mono text-xs md:text-sm tracking-[0.25em] text-primary uppercase mb-3 block">
            04 / Projects Showcase
          </span>
          <h2 className="font-outfit text-3xl md:text-5xl font-bold text-ink tracking-wide">
            Delivered web, AI, and ideation solutions.
          </h2>
        </div>

        {featuredProject && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8"
          >
            <div className={`glass-card p-6 md:p-10 relative overflow-hidden ${featuredProject.glowColor} group transition-all duration-300`}>
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(20,184,166,0.05),transparent_48%,rgba(6,182,212,0.05))]" />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                <div className="lg:col-span-7 flex flex-col justify-between relative z-10">
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <span className="font-mono text-[10px] tracking-wider text-accent border border-accent/20 px-2 py-0.5 rounded font-semibold uppercase">
                        Spotlight Featured
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">
                        {featuredProject.date}
                      </span>
                    </div>

                    <h3 className="font-outfit text-2xl md:text-4xl font-extrabold text-ink mb-2 tracking-wide">
                      {featuredProject.title}
                    </h3>
                    
                    <span className="text-xs text-accent font-mono block mb-4 uppercase tracking-wider">
                      Role: {featuredProject.role}
                    </span>

                    <p className="text-muted font-light text-sm md:text-base leading-relaxed mb-6 max-w-xl">
                      {featuredProject.desc}
                    </p>

                    <div className="space-y-2 mb-8">
                      <strong className="text-[10px] font-mono tracking-widest text-slate-400 uppercase block mb-3">
                        Key Workflows & Contributions
                      </strong>
                      <ul className="grid grid-cols-1 sm:grid-cols-1 gap-x-6 gap-y-2 list-none pl-0 text-xs text-slate-300 font-light">
                        {featuredProject.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent mt-1 shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-col gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {featuredProject.techs.map((tech) => (
                        <span key={tech} className="text-[9px] bg-[#111] border border-teal-500/20 px-2.5 py-1 rounded text-slate-300 font-mono transition-colors duration-300 hover:text-primary">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 pt-2">
                      <a href="https://github.com/dharshika-07" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xs uppercase font-mono tracking-wider text-slate-300 hover:text-primary transition-colors border border-slate-700 hover:border-primary px-3 py-1.5 rounded">
                        <FaGithub /> View Code
                      </a>
                      <a href="#" className="flex items-center gap-2 text-xs uppercase font-mono tracking-wider text-slate-300 hover:text-primary transition-colors border border-slate-700 hover:border-primary px-3 py-1.5 rounded">
                        <FaExternalLinkAlt /> Live Demo
                      </a>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 flex items-center justify-center relative z-10 min-h-[220px]">
                  <div className="soft-card bg-[#111] p-6 w-full text-center flex flex-col items-center justify-center h-full relative overflow-hidden shadow-lg shadow-teal-500/5 border border-teal-500/20">
                    <div className="h-20 w-20 rounded-full border-2 border-dashed border-accent/30 flex items-center justify-center bg-[#1a1a1a] mb-4">
                      <HiOutlineDatabase className="text-accent text-3xl" />
                    </div>
                    <span className="font-outfit text-sm font-bold text-ink mb-1">
                      Full Stack Architecture
                    </span>
                    <p className="text-[10px] text-slate-400 font-mono">
                      React.js &bull; FastAPI &bull; APIs
                    </p>
                  </div>
                </div>

              </div>

              <div className="h-[2px] w-0 absolute bottom-0 left-0 rounded-b-full transition-all duration-500 ease-out group-hover:w-full" style={{ backgroundColor: featuredProject.accentColor }} />
            </div>
          </motion.div>
        )}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
        >
          {secondaryProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
              }}
              className="h-full"
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
