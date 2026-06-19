import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

/**
 * LoadingScreen component handles the initial pre-loader experience.
 * It simulates progress from 00 to 100 with dynamic step sizing to feel organic,
 * and uses Framer Motion to slide up or fade out upon completion.
 */
export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let currentProgress = 0
    
    // Simulate non-linear loading to mimic real asset parsing
    const interval = setInterval(() => {
      // Generate a dynamic step value based on current percentage
      let increment = 1
      if (currentProgress < 30) {
        increment = Math.floor(Math.random() * 6) + 3 // Fast start (3-8%)
      } else if (currentProgress < 70) {
        increment = Math.floor(Math.random() * 3) + 1 // Steady drag in the middle (1-3%)
      } else if (currentProgress < 95) {
        increment = Math.floor(Math.random() * 4) + 1 // Slow build-up near completion (1-4%)
      } else {
        increment = 1 // Final stretch
      }

      currentProgress += increment

      if (currentProgress >= 100) {
        currentProgress = 100
        setProgress(100)
        clearInterval(interval)

        // Hold full state for a split second to give satisfying visual closure
        const timeout = setTimeout(() => {
          if (onComplete) onComplete()
        }, 600)

        return () => clearTimeout(timeout)
      } else {
        setProgress(currentProgress)
      }
    }, 45) // Refreshes roughly every 45ms

    return () => clearInterval(interval)
  }, [onComplete])

  // Split-letter transition variables
  const containerVariants = {
    exit: {
      y: '-100%',
      transition: {
        duration: 0.8,
        ease: [0.76, 0, 0.24, 1], // Cubic bezier easing for a sleek slide-up
        delay: 0.2
      }
    }
  }

  const contentVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    },
    exit: {
      opacity: 0,
      y: -50,
      transition: { duration: 0.4, ease: 'easeIn' }
    }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] select-none"
    >
      <motion.div 
        variants={contentVariants}
        className="flex flex-col items-center px-6 text-center"
      >
        {/* Monogram / Logo */}
        <div className="relative mb-8 flex h-16 w-16 items-center justify-center rounded-lg border border-white/5 bg-white/2 glow-secondary">
          <span className="font-outfit text-2xl font-bold tracking-widest text-gradient">D</span>
          {/* Inner blinking dot */}
          <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
        </div>

        {/* Action text */}
        <p className="mb-2 font-mono text-xs tracking-[0.2em] text-slate-500 uppercase">
          Initializing Portfolio
        </p>

        {/* Counter Number */}
        <h1 className="font-outfit text-7xl md:text-8xl font-black tracking-tight text-slate-100 min-w-[200px] mb-6">
          {progress.toString().padStart(3, '0')}
          <span className="text-xl md:text-2xl font-semibold text-primary ml-1">%</span>
        </h1>

        {/* Linear Progress Bar */}
        <div className="relative h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary via-secondary to-accent"
            style={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut', duration: 0.1 }}
          />
        </div>

        {/* Subtitles mapping profile */}
        <div className="mt-8 h-4 overflow-hidden">
          <motion.p 
            key={progress < 40 ? 's1' : progress < 80 ? 's2' : 's3'}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="font-mono text-[10px] tracking-widest text-slate-400 uppercase"
          >
            {progress < 40 && 'Fetching developer profile...'}
            {progress >= 40 && progress < 80 && 'Loading 3D asset matrices...'}
            {progress >= 80 && 'Compiling interactive experience...'}
          </motion.p>
        </div>
      </motion.div>
    </motion.div>
  )
}
