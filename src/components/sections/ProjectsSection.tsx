import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import HologramCard from '../ui/HologramCard'
import GlitchText from '../ui/GlitchText'
import NeonButton from '../ui/NeonButton'
import { projects } from '../../data/portfolioData'

const categories = ['All', 'Full Stack', 'Backend', 'Blockchain', 'IoT']

const ProjectsSection: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState('All')
    const [hoveredProject, setHoveredProject] = useState<number | null>(null)

    const filteredProjects = activeCategory === 'All'
        ? projects
        : projects.filter(p => p.category === activeCategory)

    return (
        <section id="projects" className="section" style={{ background: 'var(--secondary-bg)' }}>
            <div className="grid-background" />

            <div style={{ maxWidth: '1400px', margin: '0 auto', width: '100%' }}>
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: 'center', marginBottom: '60px' }}
                >
                    <motion.span
                        style={{
                            fontFamily: 'var(--font-mono)',
                            color: 'var(--neon-magenta)',
                            fontSize: '0.9rem',
                            letterSpacing: '3px',
                            display: 'block',
                            marginBottom: '15px',
                        }}
                    >
                        {'<PORTFOLIO />'}
                    </motion.span>

                    <GlitchText text="Featured Projects" tag="h2" className="section-title" />

                    <p style={{
                        fontFamily: 'var(--font-body)',
                        color: 'var(--text-secondary)',
                        fontSize: '1.1rem',
                        maxWidth: '600px',
                        margin: '20px auto 0',
                    }}>
                        Explore my latest works - from AI-powered platforms to blockchain solutions
                    </p>
                </motion.div>

                {/* Category Filter */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '15px',
                        marginBottom: '50px',
                        flexWrap: 'wrap',
                    }}
                >
                    {categories.map((category) => (
                        <motion.button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                padding: '10px 25px',
                                background: activeCategory === category
                                    ? 'rgba(0, 255, 245, 0.1)'
                                    : 'transparent',
                                border: `1px solid ${activeCategory === category
                                    ? 'var(--neon-cyan)'
                                    : 'rgba(255, 255, 255, 0.1)'}`,
                                borderRadius: '30px',
                                color: activeCategory === category
                                    ? 'var(--neon-cyan)'
                                    : 'var(--text-secondary)',
                                fontFamily: 'var(--font-heading)',
                                fontSize: '0.85rem',
                                fontWeight: 500,
                                letterSpacing: '2px',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                boxShadow: activeCategory === category
                                    ? 'var(--glow-cyan)'
                                    : 'none',
                            }}
                        >
                            {category}
                        </motion.button>
                    ))}
                </motion.div>

                {/* Projects Grid */}
                <motion.div
                    layout
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                        gap: '30px',
                    }}
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                onMouseEnter={() => setHoveredProject(project.id)}
                                onMouseLeave={() => setHoveredProject(null)}
                            >
                                <HologramCard
                                    glowColor={project.featured ? 'var(--neon-cyan)' : 'var(--neon-purple)'}
                                >
                                    {/* Project Header */}
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'flex-start',
                                        marginBottom: '20px',
                                    }}>
                                        <div style={{
                                            display: 'flex',
                                            gap: '10px',
                                        }}>
                                            <span style={{
                                                padding: '4px 12px',
                                                background: 'rgba(0, 255, 245, 0.1)',
                                                border: '1px solid var(--neon-cyan)',
                                                borderRadius: '20px',
                                                fontFamily: 'var(--font-mono)',
                                                fontSize: '0.7rem',
                                                color: 'var(--neon-cyan)',
                                            }}>
                                                {project.category}
                                            </span>
                                            <span style={{
                                                padding: '4px 12px',
                                                background: 'rgba(180, 0, 255, 0.1)',
                                                border: '1px solid var(--neon-purple)',
                                                borderRadius: '20px',
                                                fontFamily: 'var(--font-mono)',
                                                fontSize: '0.7rem',
                                                color: 'var(--neon-purple)',
                                            }}>
                                                {project.year}
                                            </span>
                                        </div>

                                        {project.featured && (
                                            <motion.div
                                                animate={{ rotate: [0, 360] }}
                                                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                                                style={{
                                                    width: '30px',
                                                    height: '30px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    color: 'var(--neon-cyan)',
                                                    fontSize: '1.2rem',
                                                }}
                                            >
                                                ★
                                            </motion.div>
                                        )}
                                    </div>

                                    {/* Project Title */}
                                    <h3 style={{
                                        fontFamily: 'var(--font-heading)',
                                        fontSize: '1.4rem',
                                        fontWeight: 600,
                                        color: 'var(--text-primary)',
                                        marginBottom: '15px',
                                    }}>
                                        {project.title}
                                    </h3>

                                    {/* Project Description */}
                                    <p style={{
                                        fontFamily: 'var(--font-body)',
                                        fontSize: '0.95rem',
                                        color: 'var(--text-secondary)',
                                        lineHeight: 1.7,
                                        marginBottom: '20px',
                                    }}>
                                        {project.description}
                                    </p>

                                    {/* Technologies */}
                                    <div style={{
                                        display: 'flex',
                                        flexWrap: 'wrap',
                                        gap: '8px',
                                        marginBottom: '25px',
                                    }}>
                                        {project.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                style={{
                                                    padding: '4px 10px',
                                                    background: 'rgba(255, 255, 255, 0.05)',
                                                    borderRadius: '4px',
                                                    fontFamily: 'var(--font-mono)',
                                                    fontSize: '0.75rem',
                                                    color: 'var(--text-muted)',
                                                }}
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Action Buttons */}
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: hoveredProject === project.id ? 1 : 0.5 }}
                                        style={{
                                            display: 'flex',
                                            gap: '15px',
                                        }}
                                    >
                                        <NeonButton
                                            href={project.github}
                                            variant="cyan"
                                            size="sm"
                                        >
                                            ⌘ Code
                                        </NeonButton>
                                        <NeonButton
                                            href={project.live}
                                            variant="magenta"
                                            size="sm"
                                        >
                                            ◈ Live Demo
                                        </NeonButton>
                                    </motion.div>
                                </HologramCard>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* View All Button */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    style={{
                        textAlign: 'center',
                        marginTop: '60px',
                    }}
                >
                    <NeonButton variant="purple" size="lg">
                        View All Projects →
                    </NeonButton>
                </motion.div>
            </div>

            <style>{`
        .section-title {
          font-size: 3rem;
          color: var(--text-primary);
        }
        
        @media (max-width: 768px) {
          .section-title {
            font-size: 2rem;
          }
        }
      `}</style>
        </section>
    )
}

export default ProjectsSection