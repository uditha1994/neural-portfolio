import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Scene from './components/canvas/Scene'
import Navigation from './components/layout/Navigation'
import CursorFollower from './components/layout/CursorFollower'
import HeroSection from './components/sections/HeroSection'
import AboutSection from './components/sections/AboutSection'
import ProjectsSection from './components/sections/ProjectsSection'
import AcademicSection from './components/sections/AcademicSection'
import ExperienceSection from './components/sections/ExperienceSection'
import ContactSection from './components/sections/ContactSection'

const LoadingScreen: React.FC<{ isLoading: boolean }> = ({ isLoading }) => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (isLoading) {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval)
            return 100
          }
          return prev + Math.random() * 15
        })
      }, 200)
      return () => clearInterval(interval)
    }
  }, [isLoading])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'var(--primary-bg)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10000,
          }}
        >
          {/* Logo Animation */}
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 360],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              width: '100px',
              height: '100px',
              border: '3px solid var(--neon-cyan)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '40px',
              boxShadow: 'var(--glow-cyan)',
            }}
          >
            <motion.div
              animate={{
                rotate: [0, -360],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{
                width: '60px',
                height: '60px',
                border: '2px solid var(--neon-magenta)',
                borderRadius: '10px',
              }}
            />
          </motion.div>

          {/* Loading Text */}
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.9rem',
              color: 'var(--neon-cyan)',
              letterSpacing: '3px',
              marginBottom: '20px',
            }}
          >
            INITIALIZING NEURAL NETWORK
          </motion.div>

          {/* Progress Bar */}
          <div style={{
            width: '300px',
            height: '4px',
            background: 'rgba(0, 255, 245, 0.1)',
            borderRadius: '2px',
            overflow: 'hidden',
          }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              style={{
                height: '100%',
                background: 'linear-gradient(90deg, var(--neon-cyan), var(--neon-magenta))',
                boxShadow: 'var(--glow-cyan)',
              }}
            />
          </div>

          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            color: 'var(--text-muted)',
            marginTop: '15px',
          }}>
            {Math.min(Math.round(progress), 100)}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

const Footer: React.FC = () => {
  return (
    <footer style={{
      padding: '40px 5%',
      background: 'var(--secondary-bg)',
      borderTop: '1px solid rgba(0, 255, 245, 0.1)',
      textAlign: 'center',
    }}>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        {/* Logo */}
        <div style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '2rem',
          fontWeight: 700,
          color: 'var(--neon-cyan)',
          marginBottom: '20px',
          textShadow: 'var(--glow-cyan)',
        }}>
          {'<N/>'}
        </div>

        {/* Tagline */}
        <p style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--text-secondary)',
          marginBottom: '30px',
        }}>
          Crafting Digital Experiences Through Code
        </p>

        {/* Divider */}
        <div style={{
          width: '100px',
          height: '2px',
          background: 'linear-gradient(90deg, transparent, var(--neon-cyan), transparent)',
          margin: '0 auto 30px',
        }} />

        {/* Copyright */}
        <p style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.8rem',
          color: 'var(--text-muted)',
        }}>
          © {new Date().getFullYear()} | Designed & Built with
          <span style={{ color: 'var(--neon-magenta)' }}> ♥ </span>
          using React + Three.js
        </p>

        <p style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
          color: 'var(--text-muted)',
          marginTop: '10px',
        }}>
          All systems operational
        </p>
      </motion.div>
    </footer>
  )
}

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <LoadingScreen isLoading={isLoading} />

      {!isLoading && (
        <>
          {/* Custom Cursor */}
          <CursorFollower />

          {/* Scanlines Effect */}
          <div className="scanlines" />

          {/* 3D Background Scene */}
          <Scene />

          {/* Navigation */}
          <Navigation />

          {/* Main Content */}
          <main className="main-content">
            <HeroSection />
            <AboutSection />
            <ProjectsSection />
            <AcademicSection />
            <ExperienceSection />
            <ContactSection />
          </main>

          {/* Footer */}
          <Footer />
        </>
      )}
    </>
  )
}

export default App