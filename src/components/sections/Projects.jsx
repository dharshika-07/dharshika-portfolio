import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { HiOutlineExternalLink, HiOutlineSparkles, HiOutlineChevronDown, HiOutlineChevronUp } from 'react-icons/hi'
import { FaUsers, FaDatabase, FaClipboardList, FaShoppingBag, FaHeartbeat } from 'react-icons/fa'
import { SiMysql } from 'react-icons/si'

// Centralized projects database
const projectsData = [
  {
    id: 'inflection-ai',
    title: 'Inflection AI',
    role: 'Team Lead & Ideator',
    date: 'June 2025',
    category: 'AI & Accessibility Concept',
    status: 'Concept Published',
    desc: 'Applied Design Thinking methodologies to discover real-world user pain points and design a conceptual AI-driven accessibility and mental well-being solution.',
    techs: ['Design Thinking', 'Empathy Mapping', 'User Research', 'UI Mockups'],
    features: [
      'Conducted extensive user research & empathy mapping.',
      'Designed a model focused on cognitive accessibility.',
      'Formulated mental well-being conversational workflows.',
      'Led team coordination, sprints, and presentation slides.'
    ],
    icon: <HiOutlineSparkles className="text-accent" />,
    isFeatured: true,
    glowColor: 'glow-accent',
    accentColor: '#00FFA3'
  },
  {
    id: 'blood-bank',
    title: 'Blood Bank Management System',
    role: 'Full Stack Developer',
    date: 'July 2025 - Dec 2025',
    category: 'Full Stack Web Application',
    status: 'Operational',
    desc: 'A complete full-stack web portal managing blood donor registries, blood group inventory stocks, and emergency request channels.',
    techs: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'],
    features: [
      'Interactive donor registration and search system.',
      'Real-time emergency blood requests from hospitals.',
      'Automated database connectivity for blood count tracking.',
      'Mobile-responsive layout optimized for visual clarity.'
    ],
    icon: <FaHeartbeat className="text-primary" />,
    isFeatured: false,
    glowColor: 'glow-primary',
    accentColor: '#00E5FF'
  },
  {
    id: 'flower-shop',
    title: 'Online Flower Shop',
    role: 'Full Stack Developer',
    date: 'Aug 2025 - Nov 2025',
    category: 'E-Commerce Platform',
    status: 'Completed',
    desc: 'An online storefront that manages inventory databases, catalog updates, and order placement configurations.',
    techs: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'],
    features: [
      'Product catalog panel with category filtration.',
      'Customer order request tracker & order management system.',
      'Transactional database logging with PHP/MySQL.',
      'Responsive design ensuring fluid desktop & mobile layouts.'
    ],
    icon: <FaShoppingBag className="text-secondary" />,
    isFeatured: false,
    glowColor: 'glow-secondary',
    accentColor: '#7B61FF'
  }
]

/**
 * ProjectCard component represents the interactive secondary project cards.
 * It features a expand/collapse button showing more features and learnings.
 */
function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className={`glass-card p-6 border border-white/5 bg-white/1 relative flex flex-col justify-between ${project.glowColor} group transition-all duration-300 hover:border-white/10 h-full`}>
      <div>
        {/* Card Header */}
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono text-[9px] tracking-wider text-slate-500 uppercase">
            {project.category}
          </span>
          <span 
            className="font-mono text-[9px] px-2 py-0.5 border rounded-full uppercase"
            style={{ borderColor: `${project.accentColor}30`, color: project.accentColor }}
          >
            {project.status}
          </span>
        </div>

        {/* Title and Icon */}
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 bg-white/2 rounded-lg border border-white/5 text-base">
            {project.icon}
          </div>
          <h3 className="font-outfit text-base font-bold text-white leading-tight">
            {project.title}
          </h3>
        </div>

        <p className="text-xs text-slate-400 font-light leading-relaxed mb-6">
          {project.desc}
        </p>

        {/* Collapsible Key Features Drawer */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1.5 text-[10px] font-mono tracking-wider text-slate-500 uppercase hover:text-white transition-colors duration-200 mb-4"
        >
          {expanded ? (
            <>
              Hide Features <HiOutlineChevronUp />
            </>
          ) : (
            <>
              View Features <HiOutlineChevronDown />
            </>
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
              <ul className="list-disc pl-4 space-y-1.5 mb-6 text-[11px] text-slate-400 font-light">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Tech Tags */}
      <div className="flex flex-wrap gap-1.5 mt-auto relative z-10">
        {project.techs.map((tech) => (
          <span
            key={tech}
            className="text-[9px] bg-white/3 border border-white/5 px-2 py-0.5 rounded text-slate-500 font-mono transition-colors duration-300 hover:text-white"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Ambient bottom line glow */}
      <div 
        className="h-[2px] w-0 absolute bottom-0 left-0 rounded-b-full transition-all duration-500 ease-out group-hover:w-full"
        style={{ backgroundColor: project.accentColor }}
      />
    </div>
  )
}

/**
 * Projects component displays Dharshika's key development projects.
 * Focuses on a large spotlight for Inflection AI and grid panels for web databases.
 */
export default function Projects() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })

  // Split featured project and standard applications
  const featuredProject = projectsData.find(p => p.isFeatured)
  const secondaryProjects = projectsData.filter(p => !p.isFeatured)

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center bg-[#050505] section-spacing overflow-hidden border-t border-white/5"
    >
      {/* Decorative background lights */}
      <div className="absolute top-1/3 left-0 -z-10 h-[400px] w-[400px] rounded-full bg-accent/2 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 -z-10 h-[400px] w-[400px] rounded-full bg-secondary/3 blur-[140px] pointer-events-none" />

      <div className="section-container relative z-10 w-full">
        
        {/* Title Block */}
        <div className="mb-16 text-center md:text-left">
          <span className="font-mono text-xs md:text-sm tracking-[0.25em] text-primary uppercase mb-3 block">
            04 / Projects Showcase
          </span>
          <h2 className="font-outfit text-3xl md:text-5xl font-bold text-white tracking-wide">
            Delivered Web & Ideation Solutions
          </h2>
        </div>

        {/* Featured Project Spotlight */}
        {featuredProject && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8"
          >
            <div className={`glass-card p-6 md:p-10 border border-white/5 bg-white/1 relative overflow-hidden ${featuredProject.glowColor} group transition-all duration-300 hover:border-white/10`}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                {/* Featured Detail */}
                <div className="lg:col-span-7 flex flex-col justify-between relative z-10">
                  <div>
                    {/* Header tags */}
                    <div className="flex items-center gap-3 mb-6">
                      <span className="font-mono text-[10px] tracking-wider text-accent border border-accent/20 px-2 py-0.5 rounded font-semibold uppercase">
                        Spotlight Featured
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">
                        {featuredProject.date}
                      </span>
                    </div>

                    <h3 className="font-outfit text-2xl md:text-4xl font-extrabold text-white mb-2 tracking-wide">
                      {featuredProject.title}
                    </h3>
                    
                    <span className="text-xs text-accent font-mono block mb-4 uppercase tracking-wider">
                      Role: {featuredProject.role}
                    </span>

                    <p className="text-slate-400 font-light text-sm md:text-base leading-relaxed mb-6 max-w-xl">
                      {featuredProject.desc}
                    </p>

                    {/* Features list */}
                    <div className="space-y-2 mb-8">
                      <strong className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block mb-3">
                        Key Workflows & Contributions
                      </strong>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 list-none pl-0 text-xs text-slate-300 font-light">
                        {featuredProject.features.map((feature, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5">
                    {featuredProject.techs.map((tech) => (
                      <span
                        key={tech}
                        className="text-[9px] bg-white/3 border border-white/5 px-2.5 py-1 rounded text-slate-500 font-mono transition-colors duration-300 hover:text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Featured Interaction / Graphic */}
                <div className="lg:col-span-5 flex items-center justify-center relative z-10 min-h-[220px]">
                  <div className="glass-card p-6 w-full text-center flex flex-col items-center justify-center bg-white/1 border border-white/5 h-full relative overflow-hidden">
                    {/* Visual schematic representing ideation & teams */}
                    <div className="h-20 w-20 rounded-full border-2 border-dashed border-accent/20 flex items-center justify-center bg-accent/2 animate-spin-slow mb-4">
                      <FaUsers className="text-accent text-2xl" />
                    </div>
                    <span className="font-outfit text-sm font-bold text-white mb-1">
                      Design Thinking Framework
                    </span>
                    <p className="text-[10px] text-slate-500 font-mono">
                      Empathy Mapping &bull; User Research &bull; Prototypes
                    </p>
                  </div>
                </div>

              </div>

              {/* Ambient bottom line glow */}
              <div 
                className="h-[2px] w-0 absolute bottom-0 left-0 rounded-b-full transition-all duration-500 ease-out group-hover:w-full"
                style={{ backgroundColor: featuredProject.accentColor }}
              />
            </div>
          </motion.div>
        )}

        {/* Secondary Projects Grid Row */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15 }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
        >
          {secondaryProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { 
                  opacity: 1, 
                  y: 0, 
                  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } 
                }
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
