import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaDownload } from 'react-icons/fa'

export default function Contact() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })

  const contactLinks = [
    {
      icon: <FaEnvelope />,
      label: 'Email',
      value: 'dharshikag2006@gmail.com',
      href: 'mailto:dharshikag2006@gmail.com',
    },
    {
      icon: <FaPhoneAlt />,
      label: 'Phone',
      value: '+91 9080220845',
      href: 'tel:+919080220845',
    },
    {
      icon: <FaLinkedin />,
      label: 'LinkedIn',
      value: 'linkedin.com/in/dharshika-g',
      href: 'https://linkedin.com/in/dharshika-g',
    },
    {
      icon: <FaGithub />,
      label: 'GitHub',
      value: 'github.com/dharshika-07',
      href: 'https://github.com/dharshika-07',
    },
    {
      icon: <FaMapMarkerAlt />,
      label: 'Location',
      value: 'Coimbatore, Tamil Nadu',
      href: 'https://maps.google.com/?q=Coimbatore,Tamil+Nadu',
    }
  ]

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center bg-[#0A0A0A] section-spacing overflow-hidden border-t border-teal-500/10"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(20,184,166,0.1),transparent_50%)]" />

      <div className="section-container relative z-10 w-full max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="font-mono text-xs md:text-sm tracking-[0.25em] text-primary uppercase mb-3 block">
            07 / Get In Touch
          </span>
          <h2 className="font-outfit text-4xl md:text-6xl font-bold text-ink tracking-wide mb-6">
            Let's Connect.
          </h2>
          <p className="text-muted font-light text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            I am currently open for full-stack web development and AI-driven project collaborations. Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            {contactLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="glass-card p-4 flex items-center gap-4 group hover:bg-[#111] transition-colors border border-teal-500/20 hover:border-primary/50"
              >
                <div className="h-12 w-12 rounded-full bg-[#111] border border-teal-500/20 flex items-center justify-center text-xl text-primary group-hover:scale-110 transition-transform">
                  {link.icon}
                </div>
                <div>
                  <h4 className="font-mono text-xs text-slate-400 uppercase tracking-wider mb-1">
                    {link.label}
                  </h4>
                  <p className="text-sm font-medium text-ink group-hover:text-primary transition-colors">
                    {link.value}
                  </p>
                </div>
              </a>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="glass-card p-10 text-center flex flex-col items-center justify-center h-full border border-teal-500/20 glow-primary"
          >
            <div className="h-20 w-20 rounded-full bg-[#111] border border-teal-500/20 flex items-center justify-center text-3xl text-primary mb-6 animate-pulse">
              <FaDownload />
            </div>
            <h3 className="font-outfit text-2xl font-bold text-ink mb-4">
              Grab a copy of my resume
            </h3>
            <p className="text-sm text-slate-400 mb-8 max-w-sm">
              Review my skills, experience, and educational background in detail. Suitable for ATS and print.
            </p>
            <a
              href="/resume.pdf"
              download="Dharshika_G_Resume.pdf"
              className="inline-flex items-center justify-center rounded-md bg-gradient-to-r from-primary to-accent px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-teal-500/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl w-full sm:w-auto gap-2"
            >
              <FaDownload /> Download Resume
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
