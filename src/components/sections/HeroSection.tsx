import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import GlitchText from '../ui/GlitchText'
import NeonButton from '../ui/NeonButton'
import TerminalWindow from '../ui/TerminalWindow'
import { personalInfo } from '../../data/portfolioData'

const HeroSection: React.FC = () => {
    const [titleIndex, setTitleIndex] = useState(0)
    const titles = [
        'Software Engineer',
        'Lecturer',
        'Full Stack Developer',
        'Problem Solver',
        'Tech Enthusiast'
    ]

    useEffect(() => {
        const interval = setInterval(() => {
            setTitleIndex((prev) => (prev + 1) % titles.length)
        }, 3000)
        return () => clearInterval(interval)
    }, [])

    const terminalCommands = [
        'whoami',
        '> Software Engineer | Lecturer | Full Stack Developer',
        'cat skills.json',
        '> { "frontend": "React, Vue, Next.js", "backend": "Node.js, Python, Java" }',
        'echo $PASSION',
        '> Building innovative digital experiences 🚀'
    ]

    return (
        <section id="home" className="section" style={{ position: 'relative', overflow: 'hidden' }}>
            <div className="grid-background" />

            {/* Main Content Container */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '60px',
                alignItems: 'center',
                maxWidth: '1400px',
                margin: '0 auto',
                width: '100%',
                zIndex: 10,
            }}>

                {/* Left Side - Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    {/* Greeting */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '15px',
                            marginBottom: '20px',
                        }}
                    >
                        <div style={{
                            width: '40px',
                            height: '2px',
                            background: 'var(--neon-cyan)',
                            boxShadow: 'var(--glow-cyan)',
                        }} />
                        <span style={{
                            fontFamily: 'var(--font-mono)',
                            color: 'var(--neon-cyan)',
                            fontSize: '1rem',
                            letterSpacing: '3px',
                        }}>
                            WELCOME TO MY UNIVERSE
                        </span>
                    </motion.div>

                    {/* Name */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        style={{ marginBottom: '20px' }}
                    >
                        <GlitchText
                            text={personalInfo.name}
                            tag="h1"
                            className="hero-name"
                        />
                    </motion.div>

                    {/* Animated Title */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        style={{
                            height: '50px',
                            marginBottom: '30px',
                            overflow: 'hidden',
                        }}
                    >
                        <motion.h2
                            key={titleIndex}
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -50, opacity: 0 }}
                            transition={{ duration: 0.5 }}
                            style={{
                                fontFamily: 'var(--font-heading)',
                                fontSize: '1.8rem',
                                fontWeight: 500,
                                background: 'var(--gradient-primary)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                            }}
                        >
                            {titles[titleIndex]}
                        </motion.h2>
                    </motion.div>

                    {/* Tagline */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: '1.2rem',
                            color: 'var(--text-secondary)',
                            lineHeight: 1.8,
                            marginBottom: '40px',
                            maxWidth: '500px',
                        }}
                    >
                        {personalInfo.tagline}. I transform complex problems into elegant,
                        scalable solutions using cutting-edge technologies.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        style={{
                            display: 'flex',
                            gap: '20px',
                            flexWrap: 'wrap',
                        }}
                    >
                        <NeonButton
                            variant="cyan"
                            size="lg"
                            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            View Projects
                        </NeonButton>
                        <NeonButton
                            variant="magenta"
                            size="lg"
                            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            Contact Me
                        </NeonButton>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.9 }}
                        style={{
                            display: 'flex',
                            gap: '20px',
                            marginTop: '50px',
                        }}
                    >
                        {Object.entries(personalInfo.social).map(([platform, url], index) => (
                            <motion.a
                                key={platform}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.2, color: '#00fff5' }}
                                style={{
                                    color: 'var(--text-secondary)',
                                    fontSize: '1.5rem',
                                    textDecoration: 'none',
                                    transition: 'all 0.3s ease',
                                }}
                            >
                                {platform === 'github' && '⌘'}
                                {platform === 'linkedin' && '◉'}
                                {platform === 'twitter' && '◈'}
                            </motion.a>
                        ))}
                    </motion.div>
                </motion.div>

                {/* Right Side - Terminal & Decoration */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    style={{
                        position: 'relative',
                    }}
                >
                    {/* Floating decoration elements */}
                    <motion.div
                        animate={{
                            y: [0, -20, 0],
                            rotate: [0, 5, 0],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                        style={{
                            position: 'absolute',
                            top: '-50px',
                            right: '50px',
                            width: '100px',
                            height: '100px',
                            border: '2px solid var(--neon-magenta)',
                            borderRadius: '20px',
                            opacity: 0.3,
                        }}
                    />

                    <motion.div
                        animate={{
                            y: [0, 20, 0],
                            rotate: [0, -5, 0],
                        }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                        style={{
                            position: 'absolute',
                            bottom: '-30px',
                            left: '30px',
                            width: '60px',
                            height: '60px',
                            border: '2px solid var(--neon-cyan)',
                            borderRadius: '50%',
                            opacity: 0.3,
                        }}
                    />

                    {/* Terminal Window */}
                    <TerminalWindow commands={terminalCommands} typingSpeed={40} />

                    {/* Stats Cards */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: '20px',
                        marginTop: '30px',
                    }}>
                        {[
                            { label: 'Years Exp', value: '5+' },
                            { label: 'Projects', value: '50+' },
                            { label: 'Students', value: '500+' },
                        ].map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1 + index * 0.1 }}
                                whileHover={{
                                    scale: 1.05,
                                    borderColor: 'var(--neon-cyan)',
                                }}
                                style={{
                                    background: 'rgba(18, 18, 26, 0.8)',
                                    border: '1px solid rgba(0, 255, 245, 0.2)',
                                    borderRadius: '12px',
                                    padding: '20px',
                                    textAlign: 'center',
                                    backdropFilter: 'blur(10px)',
                                }}
                            >
                                <div style={{
                                    fontFamily: 'var(--font-heading)',
                                    fontSize: '2rem',
                                    fontWeight: 700,
                                    color: 'var(--neon-cyan)',
                                    textShadow: 'var(--glow-cyan)',
                                }}>
                                    {stat.value}
                                </div>
                                <div style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '0.8rem',
                                    color: 'var(--text-secondary)',
                                    marginTop: '5px',
                                    letterSpacing: '1px',
                                }}>
                                    {stat.label}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                style={{
                    position: 'absolute',
                    bottom: '40px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '10px',
                }}
            >
                <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                    letterSpacing: '2px',
                }}>
                    SCROLL DOWN
                </span>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    style={{
                        width: '2px',
                        height: '40px',
                        background: 'linear-gradient(180deg, var(--neon-cyan), transparent)',
                    }}
                />
            </motion.div>

            <style>{`
        .hero-name {
          font-size: 4rem;
          letter-spacing: 5px;
          color: var(--text-primary);
        }
        
        @media (max-width: 1024px) {
          .section > div:first-of-type {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          
          .hero-name {
            font-size: 3rem;
          }
        }
        
        @media (max-width: 768px) {
          .hero-name {
            font-size: 2.5rem;
          }
        }
      `}</style>
        </section>
    )
}

export default HeroSection