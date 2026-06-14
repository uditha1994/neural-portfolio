import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../../store/useStore'

const navItems = [
    { id: 'home', label: 'Home', icon: '⬡' },
    { id: 'about', label: 'About', icon: '◎' },
    { id: 'projects', label: 'Projects', icon: '◈' },
    { id: 'academic', label: 'Academic', icon: '◇' },
    { id: 'experience', label: 'Experience', icon: '◆' },
    { id: 'contact', label: 'Contact', icon: '◉' }
]

const Navigation: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const { activeSection, setActiveSection } = useStore()

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)

            const sections = document.querySelectorAll('.section')
            sections.forEach((section) => {
                const rect = section.getBoundingClientRect()
                if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
                    setActiveSection(section.id)
                }
            })
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [setActiveSection])

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
            setIsOpen(false)
        }
    }

    return (
        <>
            {/* Fixed Navigation */}
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 1000,
                    padding: '20px 5%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: scrolled ? 'rgba(10, 10, 15, 0.9)' : 'transparent',
                    backdropFilter: scrolled ? 'blur(20px)' : 'none',
                    borderBottom: scrolled ? '1px solid rgba(0, 255, 245, 0.1)' : 'none',
                    transition: 'all 0.3s ease',
                }}
            >
                {/* Logo */}
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.5rem',
                        fontWeight: 700,
                        color: 'var(--neon-cyan)',
                        cursor: 'pointer',
                        textShadow: 'var(--glow-cyan)',
                    }}
                    onClick={() => scrollToSection('home')}
                >
                    {'< UDITHA />'}
                </motion.div>

                {/* Desktop Menu */}
                <div style={{
                    display: 'flex',
                    gap: '30px',
                    alignItems: 'center',
                }}
                    className="desktop-menu"
                >
                    {navItems.map((item) => (
                        <motion.button
                            key={item.id}
                            onClick={() => scrollToSection(item.id)}
                            whileHover={{ scale: 1.1, color: '#00fff5' }}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: activeSection === item.id ? 'var(--neon-cyan)' : 'var(--text-secondary)',
                                fontFamily: 'var(--font-heading)',
                                fontSize: '0.85rem',
                                fontWeight: 500,
                                letterSpacing: '2px',
                                textTransform: 'uppercase',
                                cursor: 'pointer',
                                position: 'relative',
                            }}
                        >
                            {item.label}
                            {activeSection === item.id && (
                                <motion.div
                                    layoutId="activeIndicator"
                                    style={{
                                        position: 'absolute',
                                        bottom: '-8px',
                                        left: 0,
                                        right: 0,
                                        height: '2px',
                                        background: 'var(--neon-cyan)',
                                        boxShadow: 'var(--glow-cyan)',
                                    }}
                                />
                            )}
                        </motion.button>
                    ))}
                </div>

                {/* Mobile Menu Button */}
                <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsOpen(!isOpen)}
                    style={{
                        display: 'none',
                        background: 'none',
                        border: '2px solid var(--neon-cyan)',
                        padding: '10px',
                        cursor: 'pointer',
                    }}
                    className="mobile-menu-btn"
                >
                    <div style={{
                        width: '25px',
                        height: '2px',
                        background: 'var(--neon-cyan)',
                        marginBottom: '5px',
                        transition: 'all 0.3s ease',
                        transform: isOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none',
                    }} />
                    <div style={{
                        width: '25px',
                        height: '2px',
                        background: 'var(--neon-cyan)',
                        marginBottom: '5px',
                        opacity: isOpen ? 0 : 1,
                        transition: 'all 0.3s ease',
                    }} />
                    <div style={{
                        width: '25px',
                        height: '2px',
                        background: 'var(--neon-cyan)',
                        transition: 'all 0.3s ease',
                        transform: isOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
                    }} />
                </motion.button>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'spring', damping: 25 }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            right: 0,
                            bottom: 0,
                            width: '80%',
                            maxWidth: '400px',
                            background: 'rgba(10, 10, 15, 0.98)',
                            backdropFilter: 'blur(20px)',
                            zIndex: 999,
                            padding: '100px 40px',
                            borderLeft: '1px solid rgba(0, 255, 245, 0.2)',
                        }}
                    >
                        {navItems.map((item, index) => (
                            <motion.button
                                key={item.id}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                onClick={() => scrollToSection(item.id)}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '15px',
                                    width: '100%',
                                    padding: '20px 0',
                                    background: 'none',
                                    border: 'none',
                                    borderBottom: '1px solid rgba(0, 255, 245, 0.1)',
                                    color: activeSection === item.id ? 'var(--neon-cyan)' : 'var(--text-primary)',
                                    fontFamily: 'var(--font-heading)',
                                    fontSize: '1.2rem',
                                    fontWeight: 500,
                                    letterSpacing: '3px',
                                    textTransform: 'uppercase',
                                    cursor: 'pointer',
                                    textAlign: 'left',
                                }}
                            >
                                <span style={{ color: 'var(--neon-magenta)' }}>{item.icon}</span>
                                {item.label}
                            </motion.button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Vertical Progress Indicator */}
            <div style={{
                position: 'fixed',
                right: '30px',
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 100,
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
            }}
                className="progress-indicator"
            >
                {navItems.map((item) => (
                    <motion.button
                        key={item.id}
                        onClick={() => scrollToSection(item.id)}
                        whileHover={{ scale: 1.3 }}
                        style={{
                            width: '12px',
                            height: '12px',
                            borderRadius: '50%',
                            border: '2px solid',
                            borderColor: activeSection === item.id ? 'var(--neon-cyan)' : 'var(--text-muted)',
                            background: activeSection === item.id ? 'var(--neon-cyan)' : 'transparent',
                            cursor: 'pointer',
                            boxShadow: activeSection === item.id ? 'var(--glow-cyan)' : 'none',
                            transition: 'all 0.3s ease',
                        }}
                        title={item.label}
                    />
                ))}
            </div>

            <style>{`
        @media (max-width: 768px) {
          .desktop-menu {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
          .progress-indicator {
            display: none !important;
          }
        }
      `}</style>
        </>
    )
}

export default Navigation